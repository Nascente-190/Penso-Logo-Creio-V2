# 04 — SISTEMA DE CONTEÚDO DIÁRIO

---

## 4.1 Visão Geral

O coração do site é o sistema de **rotação diária de conteúdo** — todos os dias um
capítulo diferente da Bíblia é selecionado, e os 3 tipos de conteúdo daquele capítulo
são exibidos na página inicial em padrão "Z".

O sistema é **determinístico**: todos os usuários do mundo veem o mesmo conteúdo
no mesmo dia, sem consulta a banco de dados em tempo real.

---

## 4.2 Algoritmo de Seleção Diária

**Arquivo:** `src/pages/Home.jsx` (v23.1)

### Passo a Passo do Algoritmo

```
1. Obtém a data atual (YYYYMMDD) como número inteiro
   ex: 20260224

2. Gera seed pseudo-aleatória determinística:
   seed = |sin(20260224) * 10000|
   ex: seed = 7.342... → 7342

3. Carrega biblia-posts.json
   → Filtra apenas capítulos "válidos":
     (capítulo deve ter devocional + mensagem-pastoral + oração)

4. Usa seed para selecionar índice do capítulo:
   índice = seed % total_de_capitulos_validos

5. Exibe os 3 conteúdos do capítulo selecionado
```

### Horário de Troca
- A data muda à **meia-noite**, mas a seleção do conteúdo é processada a partir da
  **1h da manhã** (conforme documentado nas comunicações do sistema).

### Propriedades do Algoritmo
- **Determinístico:** mesma data → mesmo capítulo, sempre
- **Sem servidor:** roda 100% no navegador do usuário
- **Sem estado externo:** não depende de banco de dados ou API
- **Cobertura completa:** percorre todos os capítulos válidos ao longo do tempo
- **Sem repetição imediata:** o período de rotação é naturalmente distribuído

---

## 4.3 Padrão Visual "Z" na Homepage

O layout dos 3 cards segue um padrão em "Z", simulando o movimento natural do olhar:

```
┌─────────────────────────────────────────┐
│                                         │
│  📖 DEVOCIONAL (largura total — 100%)   │
│                                         │
└─────────────────────────────────────────┘
         ↓ (olho vai para baixo-esquerda)
┌──────────────────────────┐
│                          │
│  ✉ MENSAGEM PASTORAL     │
│  (esquerda — 65%)        │
│                          │
└──────────────────────────┘
         ↓ (olho vai para baixo-direita)
                      ┌────────────────────────┐
                      │                        │
                      │  🙏 ORAÇÃO             │
                      │  (direita — 65%)       │
                      │                        │
                      └────────────────────────┘
```

---

## 4.4 Estrutura dos Cards de Conteúdo

Cada card exibe:
- **Ícone do tipo** (devocional / pastoral / oração)
- **Referência bíblica** (ex: "Gênesis 01") em itálico dourado
- **Título do conteúdo**
- **Prévia do texto** (primeiras linhas)
- **Link "Ler mais"** → abre o Post.jsx completo
- **Efeito Spotlight:** brilho que segue o mouse sobre o card

---

## 4.5 Sistema de Cache da Homepage

**Dois efeitos React separados:**

### EF1 — Carregamento (mount, executa 1x)
```
componentDidMount equivalente:
  fetch('/data/biblia-posts.json')
  → armazena em rawData (useState)
```

### EF2 — Processamento (dispara quando idioma muda)
```
useEffect([idioma, rawData]):
  pega rawData (já em memória)
  → traduz labels, nomes de livros, tipos
  → atualiza postsExibidos (useState)
```

**Benefício:** Troca de PT ↔ EN é instantânea — zero re-fetch de JSON.

---

## 4.6 Os 7 Tipos de Conteúdo por Capítulo

Para cada capítulo da Bíblia, o sistema mantém até 7 tipos:

| # | Tipo | Chave | Exibido em |
|---|------|-------|-----------|
| 1 | Devocional | `devocional` | Home, Devocional Diária |
| 2 | Mensagem Pastoral | `mensagem-pastoral` | Home, Homilia |
| 3 | Oração | `oracao` | Home, Oração, Devocional Diária |
| 4 | Estudo Temático | `estudo-tematico` | Estudos |
| 5 | Terminologias-Chave | `terminologias` | Estudos |
| 6 | Temas Controversos | `temas-controversos` | Estudos |
| 7 | Pregação/Exposição Homilética | `exposicao-homiletica` | Homilia |

---

## 4.7 Frontmatter dos Arquivos de Conteúdo

Cada arquivo `.md` possui cabeçalho YAML padronizado:

```yaml
---
slug: "genesis-01-devocional"
titulo: "Quando a Vida Está Sem Forma e Vazia"
tipo: "devocional"
origem: "biblia"
livro: "genesis"
capitulo: "01"
data: "2025-12-25"
autor: "Capelão Nascente"
readTime: "8 min de leitura"
imageUrl: ""
tema_principal: "luz, ordem e repouso"
tags: ["mudanca", "medo", "esperanca"]
---
```

### Campos do Frontmatter

| Campo | Tipo | Uso |
|-------|------|-----|
| `slug` | string | URL única do post |
| `titulo` | string | Título exibido |
| `tipo` | string | Categoria do conteúdo |
| `origem` | string | Sempre "biblia" neste contexto |
| `livro` | string | Nome do livro em slug (ex: "genesis") |
| `capitulo` | string | Número com zero à esquerda (ex: "01") |
| `data` | date | Data de publicação |
| `autor` | string | Sempre "Capelão Nascente" |
| `readTime` | string | Estimativa de leitura |
| `imageUrl` | string | URL de imagem (opcional) |
| `tema_principal` | string | Tema central do conteúdo |
| `tags` | array | Tags de Temas da Vida (vincula ao filtro) |

---

## 4.8 Validação de Capítulos "Válidos"

Para o algoritmo de rotação diária, um capítulo é considerado **válido** somente se
possui os 3 tipos essenciais:
- `devocional` ✓
- `mensagem-pastoral` ✓
- `oracao` ✓

Capítulos com tipos faltando não entram na rotação da homepage.

---

## 4.9 Versículo e Pensamento do Dia (Seção Reflexão)

Acima dos cards diários, a homepage exibe uma seção de reflexão com:

**Card 1 — Versículo do Dia:**
- Versículo: Mateus 22:37 (fixo no código)
- "Amarás o Senhor teu Deus de todo o teu coração..."
- Com efeito Spotlight (brilho rastreando o mouse)

**Card 2 — Pensamento do Dia:**
- Citação de Rabi'a al-Adawiyya (mística iraquiana, séc. VIII)
- "Ó Deus, se eu Te adoro por medo do inferno, queima-me nele..."
- Mesma estilização com Spotlight

Ambos traduzem automaticamente ao mudar o idioma.
