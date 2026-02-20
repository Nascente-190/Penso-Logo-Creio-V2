# Penso Logo Creio — Plataforma Web

**Versão:** v50.0 — Refinamento Teológico do Credo
**Data do Snapshot:** 19/02/2026
**Tag de Segurança:** `v50.0-credo-refinamento-teologico`
**Branch de Backup:** `backup/v50.0-credo-refinamento-teologico-2026-02-19`

---

## Visão Geral

Plataforma teológica e editorial do projeto **Penso Logo Creio** — site de conteúdo bíblico, devocional, homilético e pastoral, assinado pelo Capelão Nascente. A plataforma combina rigor teológico, estética premium e navegação fluida, servindo como ponto central de publicação e identidade doutrinal do projeto.

---

## Novidade desta versão — Credo Apostólico do Penso Logo Creio

### O que foi adicionado

Esta versão marca a criação e publicação da **declaração doutrinária e apostólica** do projeto: o **Credo Apostólico do Penso Logo Creio** — um credo original, teologicamente rigoroso, correlato ao Credo Niceno mas de identidade própria.

#### `src/pages/Credo.jsx` — Página criada do zero

Página completa com o credo final, estruturada em seções teológicas, cada uma encabeçada por seu termo latino correspondente com tradução em português.

**Estrutura do Credo por seções:**

| Termo Latino | Tradução | Conteúdo |
|---|---|---|
| *Deus Excelsus et Propinquus* | Deus Altíssimo e Próximo | Deus Pai, criador de tudo |
| *Verbum Aeternum* | O Verbo Eterno | Preexistência de Cristo |
| *Verbum Incarnatum — Genitum, non Genitrix* | O Verbo Encarnado — O Gerado, não a Geradora | Encarnação, Christotokos/não Theotokos |
| *Mysterium Paschale* | O Mistério Pascal | Paixão, morte e sepultamento |
| *Ascensio et Adventus* | Ascensão e Advento | Ascensão e Segunda Vinda |
| *Spiritus Paracletus* | O Espírito Parácleto | Espírito Santo como Consolador |
| *Scriptura Sacra et Inspirata* | A Escritura Sagrada e Inspirada | Inspiração bíblica e hermenêutica |
| *Ecclesia Sanctorum* | A Igreja dos Santos | Igreja universal sem placa denominacional |
| *Unum Baptisma* | Um só Batismo | Batismo pela água, livre no modo |
| *Spes Aeterna* | A Esperança Eterna | Ressurreição e vida eterna |
| *Unitas in Christo* | Unidade em Cristo | Rejeição das divisões eclesiásticas |
| *Corpus Unum* | Um só Corpo | Igreja una, justificada e humilde |

**Posições teológicas distintivas do Credo:**
- **Christotokos, não Theotokos** — Maria é madre do Filho encarnado, não "mãe de Deus". O mérito está no Verbo que nela se gerou, não no ventre que o recebeu.
- **Unum Baptisma pela água** — um só batismo, uno na graça, livre no modo (aspersão ou imersão são igualmente válidas).
- **Hermenêutica de joelhos dobrados** — crítica literária séria unida à fé. Deus não pode ser encaixotado em sistemas.
- **Igreja sem placa denominacional** — convocada pelo nome de Cristo, não aprisionada em nome que homem algum tem direito de dar.
- **Filioque** — o Espírito procede do Pai e do Filho (tradição ocidental).

**Design da página:**
- Pergaminho escuro com borda dourada e sombras em camadas
- Fonte do corpo: **Cormorant Garamond** (elegante, ascendentes e descendentes longos)
- Títulos: **UnifrakturMaguntia** (blackletter gótico)
- Termos latinos em itálico dourado, com tradução em parênteses

#### `src/AppRoutes.jsx` — Rota adicionada
```
/credo → <Credo />
```

#### `src/components/NavBar.jsx` — Item adicionado ao menu
- Item **"Credo"** inserido antes de **"Contato"**
- 40px de margem esquerda para respiração visual entre o Plano de Leitura e o Credo

---

## Stack Tecnológica

- **Front-end:** React + Vite
- **Estilização:** CSS3 customizado + Tailwind (utilitários)
- **Backend / Banco de dados:** Firebase Firestore + Firebase Auth
- **Deploy:** Firebase Hosting
- **Fontes:** Google Fonts (Cormorant Garamond, UnifrakturMaguntia, Playfair Display)

---

## Estrutura de Pastas

```
/src
  /assets         → Imagens e ícones do projeto
  /components     → Componentes reutilizáveis (NavBar, Footer, etc.)
  /hooks          → Hooks customizados (useAuth, useLanguage)
  /layouts        → Layout principal com NavBar e Footer
  /pages          → Páginas de rota (Home, Credo, Privacidade, etc.)
  /styles         → CSS global, animações, responsividade
  /firebase       → Configuração e utilitários Firebase
/functions        → Cloud Functions Firebase
/scripts          → Scripts de build e geração de índices
/public           → Assets públicos (favicon, robots, sitemap)
```

---

## Protocolo de Segurança — Restauração de Emergência

Em caso de falha catastrófica, restaure este snapshot com:

```bash
# Opção 1 — via tag
git checkout v49.0-credo-apostolico

# Opção 2 — via branch de backup
git checkout backup/v49.0-credo-apostolico-2026-02-19

# Criar branch de trabalho a partir do backup
git checkout -b hotfix-restauracao
```

---

## Histórico de Versões

| Versão | Data | Descrição |
|---|---|---|
| v50.0 | 19/02/2026 | Refinamento teológico do Credo — termos latinos e seção de Maria |
| v49.0 | 19/02/2026 | Credo Apostólico do Penso Logo Creio — página, rota e navbar |
| v2.5 | 05/02/2026 | Estabilização Admin, faxina de legado (-31.577 linhas) |
| v41 | — | Projeto concluído — Bíblia completa |
| v30 | — | UI refinements |

---

> *"Penso, logo creio."*
> — Capelão Nascente
