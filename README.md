# Penso Logo Creio

> **Teologia Reformada · Devocionais · Estudos Bíblicos · Orações**

Site cristão reformado bilíngue (PT/EN) com conteúdo bíblico expositivo, devocionais diários, orações temáticas e leitura da Bíblia Sagrada — construído com React + Vite e hospedado no Firebase Hosting.

---

## 🌐 Produção

| Ambiente | URL |
|---|---|
| Firebase Hosting | https://pensologocreio-id-firebase.web.app |
| Domínio principal | https://www.pensologocreio.com.br *(quando configurado)* |

---

## 📦 Tecnologias

| Tecnologia | Versão | Função |
|---|---|---|
| React | ^19.2 | UI principal |
| Vite | ^6.4 | Build tool / Dev server |
| React Router DOM | ^7.9 | Roteamento SPA |
| React Helmet Async | ^2.0 | SEO — títulos e metadados dinâmicos |
| Firebase | ^12.7 | Hosting + Banco de dados |
| Tailwind CSS | ^4.1 | Utilidades CSS |
| Markdown-it | ^14.1 | Processamento de Markdown |
| DOMPurify | ^3.3 | Sanitização de HTML |

---

## 🗂️ Estrutura do Projeto

```
PensoLogoCreio/
├── public/
│   ├── data/
│   │   ├── tag-index.json          # Índice de tags → conteúdos (gerado via script)
│   │   └── structure-index.json    # Índice estrutural da Bíblia (gerado via script)
│   └── sitemap.xml
├── scripts/
│   ├── build-tag-index.mjs         # Gera tag-index.json e structure-index.json
│   ├── build-biblia-cache.mjs      # Cache da Bíblia para dev
│   ├── build-oracao-index.mjs      # Gera índice de orações
│   └── generate-sitemap.mjs        # Gera sitemap.xml
├── src/
│   ├── content/
│   │   ├── biblia/                 # ~16.600 arquivos .md (66 livros × capítulos × tipos)
│   │   │   └── {livro}/{cap}/      # devocional-01.md, oracao.md, estudo-tematico.md...
│   │   └── tags/                   # Conteúdo específico por tema de vida (20 tags)
│   ├── components/                 # Componentes reutilizáveis
│   ├── pages/                      # Páginas da aplicação
│   ├── utils/                      # Utilitários (loadBibleByTag, bibliaService, etc.)
│   ├── hooks/                      # Custom hooks (useLanguage, etc.)
│   ├── data/                       # Dados estáticos (versículos-chave, tagsMap, etc.)
│   └── styles/                     # CSS global e por módulo
└── firebase.json
```

---

## 📖 Páginas

| Rota | Página | Descrição |
|---|---|---|
| `/` | Home | Página inicial com destaques |
| `/homilia` | Homilia | Pregações e mensagens pastorais |
| `/estudos` | Estudos | Estudos bíblicos expositivos |
| `/devocional-diaria` | Devocional Diária | Devocional do dia com leitura bíblica |
| `/temas-da-vida/:tag` | Temas da Vida | Conteúdo por tema emocional/espiritual (20 tags) |
| `/oracoes` | Orações | Oração aleatória com versículo temático |
| `/texto-biblico` | Bíblia | Leitor da Bíblia Sagrada (ACF / KJV em EN) |
| `/credo` | Credo | Credo Apostólico bilíngue com exposição teológica |
| `/biblioteca` | Biblioteca | Acervo de artigos |
| `/contato` | Contato | Formulário de contato |
| `/privacidade` | Privacidade | Política de privacidade |

---

## 🏷️ Sistema de Tags — Temas da Vida

20 tags temáticas que indexam conteúdo bíblico por situação de vida:

`amor` · `ansiedade` · `batalha` · `depressao` · `desemprego` · `dividas` · `doenca-morte` · `duvida` · `esperanca` · `frustracao` · `futuro` · `insonia` · `luto` · `medo` · `mudanca` · `perdao` · `separacao` · `solidao` · `sonho` · `vicio`

O índice é gerado automaticamente pelo script `build-tag-index.mjs` que lê o frontmatter `tags: [...]` de cada arquivo `.md` em `src/content/biblia/`.

---

## ⚙️ Comandos

```bash
# Desenvolvimento (roda os scripts de build antes automaticamente)
npm run dev

# Build de produção
npm run build

# Regenerar apenas o índice de tags
npm run index-tags

# Deploy no Firebase
firebase deploy

# Limpeza e reinstalação de dependências
npm run clean
```

---

## 🔄 Fluxo de Conteúdo Bíblico

```
src/content/biblia/{livro}/{capitulo}/{tipo}.md
        ↓ frontmatter: tags, slug, titulo, tipo, livro, capitulo
scripts/build-tag-index.mjs
        ↓ gera
public/data/tag-index.json  →  loadBibleByTag.js  →  TemasDaVida.jsx
```

Tipos de arquivo aceitos no índice de tags: **`devocional`** e **`oracao`** apenas.

---

## 🌍 Bilinguismo (PT / EN)

- Alternância de idioma via `useLanguage()` hook (estado global)
- Botão de idioma fixo no Navbar (bandeira BR/US)
- Arquivos `.md` têm versão EN correspondente: `devocional-01-en.md`
- Campos bilíngues no frontmatter: `titulo_en`, `texto_en`
- Bíblia EN servida pela versão KJV via `bibliaService`

---

## 📋 Histórico de Versões

| Versão | Data | Descrição |
|---|---|---|
| **v55.0** | 2026-03-07 | Tipografia Credo (Grenze Gotisch) · Correção arquitetural build system: `tag-index.json` fonte única em `public/data/` · Remoção de cópia manual e entrada `manualChunks` incorreta no vite.config.js · Cache-Control no-cache para tag-index (firebase.json) · Build script com `rm -rf dist` |
| v54.0 | 2026-03-07 | Correção crítica tela preta `/texto-biblico` (Helmet title) · Tags depressao/dividas/insonia populadas (96 arquivos) · Tipografia Temas da Vida e Orações · README |
| v53.1 | 2026-02-24 | Remoção de documentação legada da raiz |
| v53.0 | 2026-02-24 | Refinamento Gn8 devocional + tipografia Credo + terminologias Gn9 + dossiê |
| v52.0 | 2026-02-21 | SEO títulos dinâmicos (Helmet) + correção bilíngue EN + legibilidade Credo |
| v51.0 | 2026-02-20 | Tradução bilíngue do Credo (PT/EN) + swipe mobile no Leitor Bíblico |
| v50.0 | 2026-02-19 | Refinamento teológico do Credo Apostólico |
| v49.0 | 2026-02-19 | Credo Apostólico do Penso Logo Creio |

---

## 🔒 Variáveis de Ambiente

Configuradas no Firebase ou em `.env.local` (não versionadas):

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

---

## ✝️ Sobre

**Penso Logo Creio** é um ministério digital de teologia reformada desenvolvido pelo Capelão Nascente. O nome é uma variação cristã do cogito cartesiano — "Penso, logo Creio" — afirmando que a fé é intelectualmente fundamentada e teologicamente robusta.

---

*Última atualização: 2026-03-07 — v55.0*
