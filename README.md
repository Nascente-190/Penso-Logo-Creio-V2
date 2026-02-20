# Penso Logo Creio — Plataforma Web

**Versão:** v51.0 — Tradução Bilíngue do Credo + Swipe Mobile
**Data do Snapshot:** 20/02/2026
**Tag de Segurança:** `v51.0-traducao-credo-en-swipe-mobile-2026-02-20`
**Branch de Backup:** `backup/v51.0-traducao-credo-en-swipe-mobile-2026-02-20`

---

## Visão Geral

Plataforma teológica e editorial do projeto **Penso Logo Creio** — site de conteúdo bíblico, devocional, homilético e pastoral, assinado pelo Capelão Nascente. A plataforma combina rigor teológico, estética premium e navegação fluida, servindo como ponto central de publicação e identidade doutrinal do projeto.

---

## Novidades desta versão — v51.0

### 1. Tradução bilíngue do Credo Apostólico (PT / EN)

#### `src/pages/Credo.jsx` — Internacionalização completa

A página do Credo passou a responder ao botão de idioma do site (`FloatingLanguageToggle`). Quando o usuário alterna para inglês, **todo o conteúdo da página é traduzido** — incluindo título, subtítulo, seções, termos latinos com suas traduções entre parênteses, e o "Amém" final.

**Implementação:**

| Elemento | Antes | Depois |
|---|---|---|
| Hook `useLanguage` | ❌ ausente | ✅ importado e ativo |
| Textos | hardcoded em português | objeto `{ pt: "...", en: "..." }` por seção |
| Título | `"Credo Apostólico"` (fixo) | `"Apostles' Creed"` em EN |
| Subtítulo | `"Penso Logo Creio"` (fixo) | `"I Think, Therefore I Believe"` em EN |
| Traduções latinas | só em português | bilíngue |
| Corpo de cada artigo | só em português | bilíngue |
| Encerramento | `"Amém."` (fixo) | `"Amen."` em EN |

**Estrutura dos dados após refatoração:**
```js
const secoes = [
  {
    latin: "Deus Excelsus et Personalis",        // imutável — é latim
    traducao: {
      pt: "Deus Altíssimo e Pessoal",
      en: "God Most High and Personal",
    },
    texto: {
      pt: `Creio em um só Deus...`,
      en: `I believe in one God...`,
    },
  },
  // ... 9 seções + 2 de conclusão
];
```

**Seções do Credo traduzidas:**

| Termo Latino | PT | EN |
|---|---|---|
| *Deus Excelsus et Personalis* | Deus Altíssimo e Pessoal | God Most High and Personal |
| *Verbum Aeternum* | O Verbo Eterno | The Eternal Word |
| *Verbum Caro* | O Verbo Encarnado | The Incarnate Word |
| *Mysterium Paschale* | O Mistério Pascal | The Paschal Mystery |
| *Ascensio et Adventus* | Ascensão e Advento | Ascension and Advent |
| *Spiritus Paracletus* | O Espírito Parácleto | The Spirit Paraclete |
| *Scriptura Sacra et Inspirata* | A Escritura Sagrada e Inspirada | The Sacred and Inspired Scripture |
| *Ecclesia Sanctorum* | A Igreja dos Santos | The Church of the Saints |
| *Unum Baptisma* | Um só Batismo | One Baptism |
| *Spes Aeterna* | A Esperança Eterna | The Eternal Hope |
| *Unitas in Christo* | Unidade em Cristo | Unity in Christ |
| *Corpus Unum* | Um só Corpo | One Body |

**Zero risco para outras páginas:** apenas `Credo.jsx` foi modificado. O hook `useLanguage`, o botão e todas as demais páginas permanecem intocados.

---

### 2. Navegação por swipe horizontal no Leitor Bíblico (mobile)

#### `src/pages/TextoBiblico.jsx` — Swipe para troca de capítulo

Em dispositivos móveis (`width ≤ 768px`), o usuário agora pode **deslizar horizontalmente** para navegar entre capítulos da Bíblia, sem precisar tocar nos botões de seta.

**Comportamento:**
- Deslize para a **esquerda** → avança para o próximo capítulo
- Deslize para a **direita** → volta ao capítulo anterior
- Swipe vertical (scroll) não é interceptado
- Movimentos menores que 50px são ignorados (evita acionamento acidental)
- Após a troca, o scroll volta automaticamente ao início do pergaminho

**Implementação:**
```js
// Ativado somente em mobile
if (window.innerWidth > 768) return;

// Detecta direção do gesto
const deltaX = endX - startX;
const deltaY = endY - startY;
if (Math.abs(deltaY) > Math.abs(deltaX)) return; // era scroll vertical
if (Math.abs(deltaX) < 50) return;               // gesto curto demais

if (deltaX < 0) irParaProximo();
else irParaAnterior();
```

---

### 3. Sitemap atualizado

#### `public/sitemap.xml`
Datas de `<lastmod>` das entradas de Cantares atualizadas para `2026-02-20`.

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
git checkout v51.0-traducao-credo-en-swipe-mobile-2026-02-20

# Opção 2 — via branch de backup (imaculada, sem novos commits)
git checkout backup/v51.0-traducao-credo-en-swipe-mobile-2026-02-20

# Criar branch de trabalho a partir do backup
git checkout -b hotfix-restauracao
```

---

## Histórico de Versões

| Versão | Data | Descrição |
|---|---|---|
| v51.0 | 20/02/2026 | Tradução bilíngue do Credo (PT/EN) + swipe mobile no Leitor Bíblico |
| v50.0 | 19/02/2026 | Refinamento teológico do Credo — termos latinos e seção de Maria |
| v49.0 | 19/02/2026 | Credo Apostólico do Penso Logo Creio — página, rota e navbar |
| v2.5  | 05/02/2026 | Estabilização Admin, faxina de legado (-31.577 linhas) |
| v41   | —          | Projeto concluído — Bíblia completa |
| v30   | —          | UI refinements |

---

> *"Penso, logo creio."*
> — Capelão Nascente
