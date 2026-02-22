# Penso Logo Creio — Plataforma Web

**Versão:** v52.0 — SEO Dinâmico (Helmet) + Correção Bilíngue EN + Legibilidade do Credo
**Data do Snapshot:** 21/02/2026
**Tag de Segurança:** `v52.0-seo-helmet-bilingue-credo-2026-02-21`
**Branch de Backup:** `backup/v52.0-seo-helmet-bilingue-credo-2026-02-21`

---

## Visão Geral

Plataforma teológica e editorial do projeto **Penso Logo Creio** — site de conteúdo bíblico, devocional, homilético e pastoral, assinado pelo Capelão Nascente. A plataforma combina rigor teológico, estética premium e navegação fluida, servindo como ponto central de publicação e identidade doutrinal do projeto.

---

## Novidades desta versão — v52.0

### 1. SEO — Títulos dinâmicos via React Helmet

#### Problema resolvido
O Google Analytics e o Google Search enxergavam todas as páginas do site com o mesmo título genérico `"Penso Logo Creio"`, incluindo os 1.000+ posts bíblicos individuais. Isso prejudicava o ranqueamento orgânico e impossibilitava a segmentação por página no GA.

#### Arquivos alterados

| Arquivo | Tipo de título | Exemplo |
|---|---|---|
| `src/pages/Post.jsx` | Dinâmico — frontmatter | `Quando a Vida Está Sem Forma — Gênesis 1 \| Penso Logo Creio` |
| `src/pages/TextoBiblico.jsx` | Dinâmico — livro/capítulo | `Gênesis 1 — Bíblia Sagrada \| Penso Logo Creio` |
| `src/pages/Oracoes.jsx` | Fixo bilíngue | `Oração \| Penso Logo Creio` |
| `src/pages/CaminhoDasEscrituras.jsx` | Fixo bilíngue | `Caminho das Escrituras \| Penso Logo Creio` |
| `src/pages/EscadariaDoConhecimento.jsx` | Fixo bilíngue | `Escadaria do Conhecimento \| Penso Logo Creio` |
| `src/pages/CalendarioNovo.jsx` | Fixo | `Plano de Leitura Bíblica \| Penso Logo Creio` |

**Dependência:** `react-helmet-async` já estava instalado (`v2.0.5`). `HelmetProvider` já estava em `main.jsx`. Zero novas dependências.

---

### 2. Correção bilíngue EN — subtítulo em português nos posts

#### Problema resolvido
Ao alternar para inglês, o subtítulo `H2` dentro do pergaminho dos posts permanecia em português (ex: `"Derrama, Ó Fogo, Tua Chama"` aparecia mesmo com o site em EN). Isso afetava 1.031 arquivos EN do conteúdo bíblico.

#### Solução — `src/pages/Post.jsx`
Correção cirúrgica no código: quando `idioma === 'en'`, o primeiro `<h2>` do conteúdo é substituído pelo título em inglês extraído do frontmatter (`titulo_en`), em vez de removido.

```js
const semH1 = removerH1Duplicado(rawContent);
const conteudoProcessado = idioma === 'en'
  ? semH1.replace(/<h2[^>]*>.*?<\/h2>/i, `<h2 style="margin-bottom:2rem"><em><strong>${tituloExibicao}</strong></em></h2>`)
  : semH1;
```

- Cobre os 1.031 arquivos EN com uma única alteração de código
- PT mode: comportamento idêntico ao anterior
- EN mode: subtítulo correto, em inglês, com respiro visual

Arquivo de conteúdo também corrigido:
- `src/content/biblia/jo/23/oracao-en.md` — linha 23: `## ***Pour Out, O Fire, Your Flame***`

---

### 3. Legibilidade e hierarquia visual da página Credo

#### Problema resolvido
A página `/credo` apresentava tipografia ilegível para texto teológico denso: texto centralizado, peso 300, line-height 2.4, sem hierarquia visual entre seções.

#### `src/pages/Credo.jsx` — refatoração visual

| Propriedade | Antes | Depois |
|---|---|---|
| `text-align` | `center` | `justify` |
| `line-height` | `2.4` | `1.95` |
| `font-weight` | `300` | `400` |
| `letter-spacing` | `1px` | `0.15px` |
| `word-spacing` | `3px` | removido |
| `font-size` (label latim) | `0.72rem` | `1.64rem` |
| Hierarquia de seção | latim + tradução juntos | label latim → título em destaque → corpo |
| Acento visual | nenhum | borda esquerda dourada (`border-left`) |
| Cor do label latim | `rgba(..., 0.55)` | `rgba(..., 0.78)` |

---

## Stack Tecnológica

- **Front-end:** React + Vite
- **Estilização:** CSS3 customizado + Tailwind (utilitários)
- **Backend / Banco de dados:** Firebase Firestore + Firebase Auth
- **Deploy:** Firebase Hosting
- **Fontes:** Google Fonts (Cormorant Garamond, UnifrakturMaguntia, Playfair Display)
- **Internacionalização:** sistema próprio via `useLanguage` hook + `localStorage`

---

## Estrutura de Pastas

```
/src
  /assets         → Imagens e ícones do projeto
  /components     → Componentes reutilizáveis (NavBar, Footer, FloatingLanguageToggle, etc.)
  /hooks          → Hooks customizados (useAuth, useLanguage)
  /layouts        → Layout principal com NavBar e Footer
  /pages          → Páginas de rota (Home, Credo, TextoBiblico, Privacidade, etc.)
  /styles         → CSS global, animações, responsividade
  /firebase       → Configuração e utilitários Firebase
/functions        → Cloud Functions Firebase
/scripts          → Scripts de build e geração de índices
/public           → Assets públicos (favicon, robots.txt, sitemap.xml)
```

---

## Protocolo de Segurança — Restauração de Emergência

Em caso de falha catastrófica, restaure este snapshot com:

```bash
# Opção 1 — via tag
git checkout v52.0-seo-helmet-bilingue-credo-2026-02-21

# Opção 2 — via branch de backup (imaculada, sem novos commits)
git checkout backup/v52.0-seo-helmet-bilingue-credo-2026-02-21

# Criar branch de trabalho a partir do backup
git checkout -b hotfix-restauracao
```

---

## Histórico de Versões

| Versão | Data | Descrição |
|---|---|---|
| v52.0 | 21/02/2026 | SEO dinâmico (Helmet) + correção bilíngue EN + legibilidade Credo |
| v51.0 | 20/02/2026 | Tradução bilíngue do Credo (PT/EN) + swipe mobile no Leitor Bíblico |
| v50.0 | 19/02/2026 | Refinamento teológico do Credo — termos latinos e seção de Maria |
| v49.0 | 19/02/2026 | Credo Apostólico do Penso Logo Creio — página, rota e navbar |
| v2.5  | 05/02/2026 | Estabilização Admin, faxina de legado (-31.577 linhas) |
| v41   | —          | Projeto concluído — Bíblia completa |
| v30   | —          | UI refinements |

---

> *"Penso, logo creio."*
> — Capelão Nascente
