# 08 — RECURSOS ESPECIAIS

---

## 8.1 Sistema Bilingue (PT / EN)

### Visão Geral
O site é **totalmente bilíngue** em português (PT-BR) e inglês (EN-US).
A troca é instantânea e abrange toda a interface e, quando disponível, o conteúdo.

---

### 8.1.1 Hook `useLanguage.js`

```javascript
// Estrutura do hook
const { idioma, toggleLanguage } = useLanguage();

// idioma: 'pt' | 'en'
// toggleLanguage(): alterna e persiste no localStorage

// Armazenamento:
localStorage.setItem('site_language', 'pt' | 'en');

// Comunicação entre componentes:
window.dispatchEvent(new Event('language_change'));
```

Qualquer componente que escute `language_change` re-renderiza com o novo idioma.

---

### 8.1.2 Botão Flutuante de Idioma

**Posição:** Lateral direita da viewport, centralizado verticalmente (position: fixed)

```
Estado PT:    Estado EN:
  [🇧🇷]         [🇺🇸]
```

- **Hover:** fundo colorido aparece, botão avança
- **Clique:** chama `toggleLanguage()` — troca imediata
- **Permanece visível** em todas as páginas

---

### 8.1.3 Cobertura da Tradução

| Elemento | Traduzido? |
|----------|-----------|
| Navbar (todos os labels) | ✅ |
| Títulos de páginas | ✅ |
| Descrições e subtítulos | ✅ |
| Botões e labels de UI | ✅ |
| Nomes dos livros bíblicos | ✅ |
| Tipos de conteúdo | ✅ |
| Meses e dias | ✅ |
| Footer | ✅ |
| Conteúdo artigos (PT→EN) | ✅ (quando arquivo EN existe) |
| Bíblia Sagrada | ✅ (ACF ↔ KJV automático) |
| Credo Apostólico | ✅ (PT e EN completos) |
| Mensagens de erro/loading | ✅ |

---

### 8.1.4 Arquivos Bilíngues de Conteúdo

Para cada artigo, existem dois arquivos:
```
devocional-01.md       ← versão portuguesa
devocional-01-en.md    ← versão inglesa
```

**Lógica de carregamento (Post.jsx):**
1. Se idioma = 'en': busca o campo `texto_en` no post
2. Se não disponível: carrega o arquivo `-en.md` correspondente
3. Se nenhum EN disponível: exibe versão PT como fallback

---

## 8.2 Leitor de Artigos (Post.jsx)

**Arquivo:** `src/pages/Post.jsx` (v32.5)

### Sistema Dual de Carregamento

```
Rota: /artigo/:slug ou /biblia/:livro/:slug
         ↓
1. Tenta carregar LOCAL:
   src/content/biblia/{livro}/{capitulo}/{tipo}.md
         ↓ (se 404)
2. Tenta carregar FIREBASE:
   Firestore → coleção 'posts' → documento {slug}
         ↓ (se erro de rede)
3. ERRO: sugere desabilitar bloqueador de rastreamento
```

### UI do Artigo

```
┌─────────────────────────────────────┐
│  [← Voltar]                         │
│                                     │
│  Imagem Hero (se disponível)        │
│                                     │
│  ✦ Gênesis 01 ✦ (em dourado)       │
│                                     │
│  TÍTULO DO ARTIGO                   │
│                                     │
│  Tipo • Data • ⏱ Tempo de leitura  │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  Conteúdo Markdown renderizado      │
│  (HTML sanitizado pelo DOMPurify)   │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  [📷 Instagram] [🔗 Copiar link]    │
└─────────────────────────────────────┘
```

### Navegação Inteligente
- Botão "← Voltar" usa `location.state.from` para retornar à origem exata
- Se sem origem: retorna para `/` (homepage)
- `scrollTo(0,0)` no mount para sempre começar do topo

---

## 8.3 Efeito Spotlight nos Cards

Implementado nos cards da homepage e outras seções:

```javascript
// Mouse tracking
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  card.style.background = `
    radial-gradient(circle at ${x}px ${y}px,
      rgba(212,175,55,0.15) 0%,
      transparent 60%)
  `;
});
```

Resultado: área brilhante que segue o mouse, criando sensação de foco de luz sacra.

---

## 8.4 SEO e Meta Tags Dinâmicos (v52.0)

**Biblioteca:** React Helmet

### Títulos por Página
```
/                    → "Penso Logo Creio — Teologia para a Vida"
/caminho-das-escrituras → "Homilia | Penso Logo Creio"
/escadaria-do-conhecimento → "Estudos | Penso Logo Creio"
/devocional-diaria   → "Devocional Diária | Penso Logo Creio"
/temas-da-vida       → "Temas da Vida | Penso Logo Creio"
/oracoes             → "Oração | Penso Logo Creio"
/texto-biblico       → "Bíblia Sagrada | Penso Logo Creio"
/calendario          → "Plano de Leitura | Penso Logo Creio"
/credo               → "Credo Apostólico | Penso Logo Creio"
/contato             → "Contato | Penso Logo Creio"
```

### Open Graph (Compartilhamento Social)
```html
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="..." />
<meta property="og:url" content="..." />
```

---

## 8.5 Sitemap XML

**Arquivo:** `public/sitemap.xml` (atualizado na v52.0 com `/credo`)

Inclui todas as rotas públicas para indexação pelos motores de busca (Google, Bing).
Atualizado a cada nova rota adicionada.

---

## 8.6 Responsividade e Mobile

**Arquivo:** `src/styles/responsive-mobile.css`

### Swipe em Mobile (TextoBiblico.jsx — v51.0)
```javascript
// Touch events para troca de capítulo
touchstart: registra posição X inicial
touchend: calcula deltaX
  deltaX > 50px  → capítulo anterior
  deltaX < -50px → próximo capítulo
```

### Otimizações Específicas
- Navbar compacta sem quebra de linha
- Cards empilhados em coluna única
- Formulários de largura total
- Botões com área de toque adequada (mín. 44x44px)
- Scroll horizontal prevenido

---

## 8.7 Proteção de Conteúdo

### DOMPurify
Todo conteúdo Markdown convertido para HTML passa pelo DOMPurify antes da renderização:
- Remove scripts maliciosos
- Remove atributos de evento (`onclick`, `onerror`, etc.)
- Permite apenas HTML seguro

### Admin Protegido
A rota `/admin/publish` é renderizada condicionalmente:
```jsx
{isAdmin && <Route path="/admin/publish" element={<AdminPublish />} />}
```
Usuários não autenticados como admin simplesmente não veem a rota.

---

## 8.8 Lazy Loading de Páginas

Todas as páginas usam `React.lazy()` + `Suspense`:

```jsx
const Home = lazy(() => import('./pages/Home'));
const Credo = lazy(() => import('./pages/Credo'));
// ...todas as páginas

<Suspense fallback={<Loading />}>
  <Routes>
    <Route path="/" element={<Home />} />
    ...
  </Routes>
</Suspense>
```

**Benefício:** o bundle inicial é mínimo — cada página só carrega quando acessada.

---

## 8.9 Componente EditorialSwap

**Arquivo:** `src/components/EditorialSwap.jsx`

Permite alternar entre dois conteúdos sem recarregar a página:
- Botões de seleção com estado visual
- Transição suave ao trocar
- Mantém a posição de scroll

**Componente Triple (EditorialSwapTriple):**
- Versão com 3 botões para os Estudos
- Mesma lógica, mas gerencia 3 estados de conteúdo
