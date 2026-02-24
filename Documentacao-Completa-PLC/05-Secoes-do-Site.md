# 05 — SEÇÕES DO SITE (ANÁLISE FUNCIONAL)

---

## 5.1 INÍCIO — Home

**Rota:** `/`
**Arquivo:** `src/pages/Home.jsx` (v23.1)

### Estrutura da Página

**Bloco 1 — Hero Section:**
- Imagem de fundo: "Mockup da Homepage.webp"
- Overlay escuro 40% para legibilidade
- Título principal: "Bem-vindo ao Penso Logo Creio"
- Subtítulo: "Espaço para reflexão sobre fé, vida e teologia"

**Bloco 2 — Reflexão Diária:**
- Dois cards lado a lado com efeito Spotlight
- Card Esquerdo: Versículo do Dia (Mateus 22:37)
- Card Direito: Pensamento do Dia (citação de Rabi'a)

**Bloco 3 — Conteúdo Diário (Padrão Z):**
- Card 1 (full-width): Devocional do dia
- Card 2 (esquerda 65%): Mensagem Pastoral do dia
- Card 3 (direita 65%): Oração do dia
- "Sincronizando..." durante carregamento

---

## 5.2 HOMILIA — Caminho das Escrituras

**Rota:** `/caminho-das-escrituras`
**Arquivo:** `src/pages/CaminhoDasEscrituras.jsx`

### Descrição
Página editorial de pregação e mensagem pastoral organizada por livro e capítulo bíblico.

### Tipos de Conteúdo Exibidos
1. **Mensagem Pastoral** — reflexão pastoral sobre o capítulo
2. **Pregação Técnico-Homilética** (Exposição Homilética) — análise técnica, estrutural e teológica da perícope

### Interface
- **Layout editorial de duas colunas:**
  - Coluna principal: conteúdo do artigo
  - Sidebar direita: índice bíblico para navegação
- **EditorialSwap Component:** botão para alternar entre os 2 tipos de conteúdo
- **Índice Bíblico Sidebar:** lista de livros → ao clicar, expande capítulos → ao clicar no capítulo, carrega o conteúdo
- **Breadcrumb:** indica o livro e capítulo atual

### Fluxo do Usuário
```
Usuário acessa /caminho-das-escrituras
  → Capítulo padrão carrega (ou último acessado)
  → Sidebar exibe índice de livros
  → Clica em "Gênesis" → expande capítulos 01–50
  → Clica em "Capítulo 01" → carrega Mensagem Pastoral de Gn 1
  → Clica em "Pregação" → alterna para Exposição Homilética de Gn 1
```

---

## 5.3 ESTUDOS — Escadaria do Conhecimento

**Rota:** `/escadaria-do-conhecimento`
**Arquivo:** `src/pages/EscadariaDoConhecimento.jsx`

### Descrição
Página de estudos teológicos com três perspectivas analíticas para cada capítulo bíblico.

### Tipos de Conteúdo Exibidos
1. **Estudo Temático** — abordagem do tema central do capítulo
2. **Terminologias-Chave** — glossário de termos teológicos do capítulo
3. **Temas Controversos** — análise de questões hermenêuticas ou doutrinárias difíceis

### Interface
- **Layout triplo em colunas** (três cards lado a lado)
- **EditorialSwapTriple Component:** navegação entre os 3 tipos
- **Índice Bíblico Sidebar:** mesma lógica de Homilia
- Ao selecionar um capítulo, todos os 3 estudos carregam

### Proposta de Valor
"A Escadaria do Conhecimento" — cada degrau aprofunda a compreensão:
- Estudo Temático (visão geral)
- Terminologias (fundação lexical)
- Controvérsias (pensamento crítico)

---

## 5.4 DEVOCIONAL DIÁRIA

**Rota:** `/devocional-diaria`
**Arquivo:** `src/pages/DevocionalDiaria.jsx`

### Descrição
Página editorial focada na vida devocional diária — meditação e oração.

### Tipos de Conteúdo Exibidos
1. **Devocional** — meditação do capítulo (reflexão pessoal, aplicação prática)
2. **Oração do Dia** — oração estruturada baseada no capítulo

### Interface
- Layout editorial principal + sidebar de índice bíblico
- **EditorialSwap:** alterna entre Devocional e Oração
- Navegação por livro/capítulo via sidebar

### Diferença vs. Home
- A Home mostra o conteúdo do **dia atual** (algoritmo de rotação)
- Devocional Diária permite **navegar livremente** por qualquer capítulo

---

## 5.5 TEMAS DA VIDA

**Rota:** `/temas-da-vida` e `/temas-da-vida/:tag`
**Arquivo:** `src/pages/TemasDaVida.jsx`

### Descrição
Biblioteca de conteúdo temático organizada pelos 20 grandes temas existenciais.
Permite ao usuário encontrar devocionais e orações relevantes ao momento de vida.

### Os 20 Temas Disponíveis

| # | Tag | Tema PT | Tema EN |
|---|-----|---------|---------|
| 1 | `amor` | Amor | Love |
| 2 | `ansiedade` | Ansiedade | Anxiety |
| 3 | `batalha` | Batalha | Battle |
| 4 | `depressao` | Depressão | Depression |
| 5 | `desemprego` | Desemprego | Unemployment |
| 6 | `dividas` | Dívidas | Debts |
| 7 | `doenca-morte` | Doença-Morte | Sickness & Death |
| 8 | `duvida` | Dúvida | Doubt |
| 9 | `esperanca` | Esperança | Hope |
| 10 | `frustracao` | Frustração | Frustration |
| 11 | `futuro` | Futuro | Future |
| 12 | `insonia` | Insônia | Insomnia |
| 13 | `luto` | Luto | Grief |
| 14 | `medo` | Medo | Fear |
| 15 | `mudanca` | Mudança | Change |
| 16 | `perdao` | Perdão | Forgiveness |
| 17 | `separacao` | Separação | Separation |
| 18 | `solidao` | Solidão | Loneliness |
| 19 | `sonho` | Sonho | Dream |
| 20 | `vicio` | Vício | Addiction |

### Interface
- **Carrossel de Chips:** 20 chips temáticos navegáveis horizontalmente
- **Filtros:**
  - Por tipo: Todos / Devocional / Oração
  - Por testamento: Todos / Antigo Testamento / Novo Testamento
- **Grid de Resultados:** cards com título, livro/capítulo, tipo
- **URL como Estado:** selecionar "Ansiedade" vai para `/temas-da-vida/ansiedade`
  (permite compartilhar link direto de um tema)

### Performance
- Usa `tag-index.json` para lookup O(1) — sem varredura de todos os posts
- Filtragem adicional ocorre in-memory após o carregamento inicial do índice

### Fluxo do Usuário
```
Usuário chega em /temas-da-vida
  → Vê os 20 chips de temas
  → Clica em "Ansiedade"
  → URL vai para /temas-da-vida/ansiedade
  → Grid mostra todos os conteúdos sobre Ansiedade
  → Pode filtrar por "Oração" e "Novo Testamento"
  → Clica num card → abre Post.jsx completo
  → Botão Voltar → retorna para /temas-da-vida/ansiedade
```

---

## 5.6 ORAÇÃO

**Rota:** `/oracoes`
**Arquivo:** `src/pages/Oracoes.jsx`

### Descrição
Galeria completa das orações do site, organizadas por capítulo bíblico.
Para quando o usuário quer simplesmente orar com a Palavra.

### Interface
- **Grid de cards** de orações
- Cada card: referência bíblica + título + prévia da oração
- Clique abre o Post.jsx com a oração completa
- Usa `oracao-index.json` para carregamento otimizado

---

## 5.7 CREDO APOSTÓLICO

**Rota:** `/credo`
**Arquivo:** `src/pages/Credo.jsx`

### Descrição
Página dedicada ao Credo Apostólico com profundidade teológica e linguagem litúrgica.
Adicionada em v51.0, refinada em v52.0.

### As 11 Seções Teológicas

| # | Título Latino | Tradução |
|---|--------------|---------|
| 1 | Deus Excelsus et Personalis | Deus Altíssimo e Pessoal |
| 2 | Verbum Aeternum | O Verbo Eterno |
| 3 | Verbum Caro | O Verbo Encarnado |
| 4 | Mysterium Paschale | O Mistério Pascal |
| 5 | Ascensio et Adventus | Ascensão e Advento |
| 6 | Spiritus Paracletus | O Espírito Paráclito |
| 7 | Scriptura Sacra et Inspirata | A Escritura Sagrada e Inspirada |
| 8 | Ecclesia Sanctorum | A Igreja dos Santos |
| 9 | Unum Baptisma | Um só Batismo |
| 10 | Communio Sanctorum | Comunhão dos Santos |
| 11 | Vita Aeterna | A Vida Eterna |

### Características Especiais
- **Latim teológico:** títulos em latim com tradução e explicação
- **Bilingue PT/EN:** cada seção disponível nos dois idiomas
- **Distinção teológica:** seção 3 explica a distinção Theotokos/Christotokos
- **Design litúrgico:** texto dourado sobre fundo escuro, tipografia serifada
- **SEO:** títulos dinâmicos via Helmet (v52.0)

### Propósito Pastoral
Apresentado como "um ato de guerra espiritual" — declarar fé publicamente "ao mundo
e ao inferno", afirmando a identidade cristã de forma robusta e fundamentada.

---

## 5.8 CONTATO

**Rota:** `/contato`
**Arquivo:** `src/pages/Contato.jsx`

### Descrição
Canal pastoral para comunicação direta com o ministério.

### Estrutura da Página

**Layout de duas colunas:**

Coluna Esquerda:
- Citação inspiracional: "Escrever é uma forma de oração..."
- Breve texto pastoral de acolhimento
- Endereço de e-mail: `nascente@pensologocreio.com.br`

Coluna Direita:
- **Formulário Zoho Forms** (embed)
- Campos: Nome, E-mail, Mensagem
- Tratamento profissional via Zoho

**Rodapé da página:**
- Citação pastoral sobre partilhar fardos

### Usos do Formulário
- Pedidos de oração
- Dúvidas teológicas
- Testemunhos
- Qualquer contato pastoral
- Sugestões para o site

### Responsividade
- Mobile: colunas empilham verticalmente
- Formulário Zoho se ajusta à largura disponível

---

## 5.9 POLÍTICA DE PRIVACIDADE

**Rota:** `/privacidade`
**Arquivo:** `src/pages/Privacidade.jsx`

- Documento legal de privacidade
- Acessível via link no rodapé
- Design mantém a identidade visual do site
