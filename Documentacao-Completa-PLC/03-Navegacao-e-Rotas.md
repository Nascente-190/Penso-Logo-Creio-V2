# 03 — NAVEGAÇÃO E ROTAS

---

## 3.1 Tabela Completa de Rotas

| Rota | Componente | Tipo | Descrição |
|------|-----------|------|-----------|
| `/` | `Home.jsx` | Pública | Página inicial com conteúdo diário |
| `/caminho-das-escrituras` | `CaminhoDasEscrituras.jsx` | Pública | Homilia |
| `/escadaria-do-conhecimento` | `EscadariaDoConhecimento.jsx` | Pública | Estudos Teológicos |
| `/devocional-diaria` | `DevocionalDiaria.jsx` | Pública | Devocional Diária |
| `/temas-da-vida` | `TemasDaVida.jsx` | Pública | Temas da Vida (listagem) |
| `/temas-da-vida/:tag` | `TemasDaVida.jsx` | Pública | Temas da Vida (filtrado por tag) |
| `/oracoes` | `Oracoes.jsx` | Pública | Galeria de Orações |
| `/texto-biblico` | `TextoBiblico.jsx` | Pública | Bíblia Sagrada completa |
| `/calendario` | `CalendarioNovo.jsx` | Pública | Plano de Leitura Bíblica Anual |
| `/credo` | `Credo.jsx` | Pública | Credo Apostólico |
| `/contato` | `Contato.jsx` | Pública | Página de Contato |
| `/privacidade` | `Privacidade.jsx` | Pública | Política de Privacidade |
| `/login` | `Login.jsx` | Pública | Login administrativo |
| `/admin/publish` | `AdminPublish.jsx` | **Protegida** | Painel de publicação admin |
| `/artigo/:slug` | `Post.jsx` | Pública | Leitor de artigo (slug) |
| `/post/:slug` | `PostPage.jsx` | Pública | Página de post alternativa |
| `/biblia/:livro/:slug` | `Post.jsx` | Pública | Posts de oração/conteúdo bíblico |
| `*` | `PaginaNaoEncontrada.jsx` | Pública | Página 404 |

---

## 3.2 Navbar — Barra de Navegação Principal

**Arquivo:** `src/components/NavBar.jsx` (v52.0)

### Itens do Menu (ordem da esquerda para direita)

| Posição | Label PT | Label EN | Rota |
|---------|----------|----------|------|
| 1 | Início | Home | `/` |
| 2 | Homilia | Homily | `/caminho-das-escrituras` |
| 3 | Estudos | Studies | `/escadaria-do-conhecimento` |
| 4 | Devocional Diária | Daily Devotional | `/devocional-diaria` |
| 5 | Temas da Vida | Life Themes | `/temas-da-vida` |
| 6 | Oração | Prayer | `/oracoes` |
| 7 | Bíblia | Bible | `/texto-biblico` |
| 8 ★ | 📜 Plano de Leitura Bíblica Anual | 📜 Annual Bible Reading Plan | `/calendario` |
| 9 | Credo | Creed | `/credo` |
| 10 → | Contato | Contact | `/contato` |

★ Item especial: borda verde `#70AF1E`, background em gradiente, emoji 📜 — destaque visual máximo
→ Item alinhado à direita (margin-left: auto)

---

## 3.3 Estilização da Navbar

### Cores e Tipografia
```css
font-family: 'Cormorant Garamond', serif;
font-size: 1.15rem;
color: #D4AF37;          /* dourado base */
text-shadow: 0 0 8px rgba(212,175,55,0.4);  /* brilho suave */
```

### Estado Hover
```css
color: white;
text-shadow: 0 0 12px rgba(255,255,255,0.9),
             0 0 20px rgba(212,175,55,0.7),
             0 0 35px rgba(212,175,55,0.4);
transform: translateY(-1px);
/* linha dourada aparece abaixo */
```

### Estado Ativo (página atual)
```css
/* Mesmos efeitos do hover, mas persistentes */
/* Linha dourada gradiente permanente abaixo do texto */
```

### Item Especial — Plano de Leitura
```css
border: 1.5px solid #70AF1E;
background: linear-gradient(135deg, rgba(112,175,30,0.08), rgba(212,175,55,0.05));
border-radius: 6px;
padding: 4px 10px;
```

### Responsividade
| Breakpoint | Ajuste |
|-----------|--------|
| `max-width: 1024px` | `font-size: 1.05rem`, `gap: 6` |
| `max-width: 768px` | `font-size: 0.95rem`, `gap: 4`, padding reduzido |

### Efeito Ripple
Clique nos links gera animação ripple circular (visual feedback).

---

## 3.4 Lógica de Detecção de Rota Ativa

Função `getActiveRoot()` no NavBar:
- Compara o pathname atual com o prefixo de cada rota
- Suporte a rotas aninhadas: `/escadaria-do-conhecimento/artigo/xyz` mantém "Estudos" ativo
- Rota especial: `/texto-biblico` detectada como módulo independente
- Fallback: `/` para caminhos não mapeados

---

## 3.5 Layout Principal (LayoutPrincipal.jsx)

Estrutura hierárquica do layout:

```
<LayoutPrincipal>
  ├── <Header>
  │   ├── Logo (link para /)
  │   └── <NavBar />
  ├── <main>
  │   └── {children} ← conteúdo da página atual
  └── <Footer />
</LayoutPrincipal>
```

Todas as páginas públicas são envolvidas neste layout, garantindo consistência visual.

---

## 3.6 Botão Flutuante de Idioma

**Posição:** Lateral direita, centralizado verticalmente (fixo na viewport)

```
[🇧🇷] ← estado PT
[🇺🇸] ← estado EN
```

- Comportamento: revela-se ao hover com cor de fundo
- Ação: chama `toggleLanguage()` do hook `useLanguage`
- Resultado: troca instantânea de todos os textos da interface
- Persistência: salvo em `localStorage` como `site_language`

---

## 3.7 Sistema de Navegação Interna (Post.jsx)

O botão "Voltar" em artigos usa memória de origem:

```jsx
// Quando navega para um post:
navigate(`/artigo/${slug}`, { state: { from: '/devocional-diaria' } })

// No Post.jsx, ao clicar Voltar:
navigate(location.state?.from ?? '/')
```

Isso garante que o usuário retorna à seção correta, e não sempre ao início.
