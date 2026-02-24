# 02 — ARQUITETURA TÉCNICA

---

## 2.1 Estrutura de Diretórios (Raiz do Projeto)

```
PensoLogoCreio/
├── public/
│   ├── sitemap.xml                  # Sitemap para SEO
│   ├── data/
│   │   ├── biblia-posts.json        # Índice mestre de todos os posts
│   │   ├── tag-index.json           # Lookup O(1) por tag de tema de vida
│   │   ├── oracao-index.json        # Índice específico de orações
│   │   ├── structure-index.json     # Estrutura hierárquica livro/capítulo
│   │   ├── pt_acf.json              # Bíblia completa em Português (ACF)
│   │   ├── en_kjv.json              # Bíblia completa em Inglês (KJV)
│   │   └── plans/
│   │       └── plano_anual.json     # Plano de leitura anual
│   └── images/                      # Assets estáticos
│
├── src/
│   ├── AppRoutes.jsx                # Roteador central (v23.1)
│   ├── main.jsx                     # Entry point da aplicação
│   ├── App.jsx                      # Componente raiz
│   │
│   ├── components/
│   │   ├── NavBar.jsx               # Barra de navegação (v52.0)
│   │   ├── Footer.jsx               # Rodapé com Instagram e Privacidade
│   │   ├── LayoutPrincipal.jsx      # Wrapper: Header + Navbar + Footer
│   │   ├── Loading.jsx              # Fallback de carregamento (Suspense)
│   │   ├── EditorialSwap.jsx        # Alternador de 2 conteúdos
│   │   ├── EditorialSwapTriple.jsx  # Alternador de 3 conteúdos
│   │   └── [outros componentes]
│   │
│   ├── pages/
│   │   ├── Home.jsx                 # Página inicial (v23.1)
│   │   ├── CaminhoDasEscrituras.jsx # Homilia
│   │   ├── EscadariaDoConhecimento.jsx # Estudos
│   │   ├── DevocionalDiaria.jsx     # Devocional Diária
│   │   ├── TemasDaVida.jsx          # Temas da Vida
│   │   ├── Oracoes.jsx              # Oração
│   │   ├── TextoBiblico.jsx         # Bíblia Sagrada (v49.7)
│   │   ├── CalendarioNovo.jsx       # Plano de Leitura Bíblica
│   │   ├── Credo.jsx                # Credo Apostólico
│   │   ├── Contato.jsx              # Contato
│   │   ├── Privacidade.jsx          # Política de Privacidade
│   │   ├── Post.jsx                 # Leitor de Artigos (v32.5)
│   │   ├── PostPage.jsx             # Página de Post alternativa
│   │   ├── Login.jsx                # Login (acesso admin)
│   │   ├── AdminPublish.jsx         # Painel admin (protegido)
│   │   └── PaginaNaoEncontrada.jsx  # 404
│   │
│   ├── content/
│   │   └── biblia/
│   │       ├── genesis/
│   │       │   ├── 01/
│   │       │   │   ├── devocional-01.md
│   │       │   │   ├── devocional-01-en.md
│   │       │   │   ├── mensagem-pastoral.md
│   │       │   │   ├── mensagem-pastoral-en.md
│   │       │   │   ├── oracao.md
│   │       │   │   ├── oracao-en.md
│   │       │   │   ├── estudo-tematico.md
│   │       │   │   ├── estudo-tematico-en.md
│   │       │   │   ├── terminologias.md
│   │       │   │   ├── terminologias-en.md
│   │       │   │   ├── temas-controversos.md
│   │       │   │   ├── temas-controversos-en.md
│   │       │   │   ├── exposicao-homiletica.md
│   │       │   │   └── exposicao-homiletica-en.md
│   │       │   └── [02/ ... N/]
│   │       └── [exodo/ ... apocalipse/]
│   │
│   ├── hooks/
│   │   ├── useLanguage.js           # Hook de idioma (PT/EN)
│   │   └── useAuth.js               # Hook de autenticação Firebase
│   │
│   ├── utils/
│   │   └── markdownProcessor.js     # Conversor Markdown → HTML
│   │
│   ├── styles/
│   │   └── responsive-mobile.css    # Regras de responsividade
│   │
│   └── scripts/
│       ├── build-tag-index.mjs      # Gera tag-index.json
│       └── build-oracao-index.mjs   # Gera oracao-index.json
│
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 2.2 Fluxo de Dados Principal

```
Markdown Files (src/content/biblia/)
        ↓
Build Scripts (build-tag-index.mjs, build-oracao-index.mjs)
        ↓
JSON Index Files (public/data/)
        ↓
React Components (fetch JSON → process → render)
        ↓
markdownProcessor.js (Markdown → HTML)
        ↓
DOMPurify (sanitização XSS)
        ↓
DOM (renderização final)
```

**Fallback Cloud:**
```
Markdown local não encontrado
        ↓
Firebase Firestore (cloud backup)
        ↓
Mesma pipeline de processamento
```

---

## 2.3 AppRoutes.jsx — Roteador Central

**Arquivo:** `src/AppRoutes.jsx` (v23.1)

Características técnicas:
- **Lazy Loading:** Todos os componentes de página importados com `React.lazy()`
- **Suspense:** Fallback customizado `<Loading />` durante carregamento
- **Proteção de Rota:** Rota `/admin/publish` verificada com hook `useAuth`
- **Layout Wrapper:** `<LayoutPrincipal>` envolve todas as rotas públicas
- **Wildcard 404:** Rota `*` apanha qualquer caminho não mapeado

Exemplo de proteção admin:
```jsx
isAdmin
  ? <Route path="/admin/publish" element={<AdminPublish />} />
  : null
```

---

## 2.4 Estratégia de Cache e Storage

| Mecanismo | Uso |
|-----------|-----|
| `localStorage` | Preferência de idioma (`site_language`), progresso do plano de leitura (`plano_v45`) |
| `IndexedDB` | Cache dos grandes arquivos JSON (pt_acf.json, en_kjv.json) |
| `useState` (in-memory) | Cache dos posts JSON já carregados (evita re-fetch na troca de idioma) |
| Session | Não utilizado |
| Firebase Firestore | Backup em nuvem dos posts publicados pelo admin |

---

## 2.5 Autenticação (Firebase)

- **Hook:** `useAuth.js`
- **Provedor:** Firebase Authentication
- **Uso:** Apenas para acesso ao painel admin (`/admin/publish`)
- **Usuários regulares:** Nenhum cadastro ou login necessário
- **Futuro:** Sistema de cadastro de usuários planejado para sincronização cross-device

---

## 2.6 Sistema de Build (Scripts)

Dois scripts de build gerenciam a indexação de conteúdo:

### `build-tag-index.mjs`
- Escaneia todos os arquivos `.md` em `src/content/biblia/`
- Extrai frontmatter (`tags`, `slug`, `tipo`, `livro`, `capitulo`)
- Gera `public/data/tag-index.json`
- Estrutura: `{ "ansiedade": [{ slug, titulo, tipo, livro, capitulo }], ... }`

### `build-oracao-index.mjs`
- Filtra apenas arquivos com `tipo: "oracao"`
- Gera `public/data/oracao-index.json`
- Estrutura otimizada para a página de Oração

### Execução:
Scripts rodados antes ou durante o build Vite para manter índices atualizados.

---

## 2.7 Processamento de Markdown

**Arquivo:** `src/utils/markdownProcessor.js`

Pipeline:
1. Recebe string Markdown bruta
2. Converte para HTML
3. Remove H1 duplicado (título já exibido pelo componente)
4. Passa pelo DOMPurify (sanitização contra XSS)
5. Retorna HTML seguro para `dangerouslySetInnerHTML`

Suporte bilíngue:
- Componente `Post.jsx` tenta carregar `devocional-01-en.md` para inglês
- Fallback para versão PT se EN não disponível
