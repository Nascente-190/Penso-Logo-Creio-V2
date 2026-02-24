# 09 — GESTÃO DE CONTEÚDO

---

## 9.1 Filosofia de Conteúdo

O Penso Logo Creio adota o modelo **"Arquivos como fonte da verdade"** (File-based CMS):
- Conteúdo vive em arquivos `.md` no repositório
- Sem dependência de banco de dados para leitura
- Firebase Firestore como backup/publicação dinâmica (admin)
- Markdown garante portabilidade e independência de plataforma

---

## 9.2 Estrutura de Conteúdo por Capítulo

Para cada capítulo bíblico, o sistema armazena até **14 arquivos** (7 tipos × 2 idiomas):

```
src/content/biblia/{livro}/{capitulo}/
├── devocional-01.md              ← Devocional (PT)
├── devocional-01-en.md           ← Devocional (EN)
├── mensagem-pastoral.md          ← Mensagem Pastoral (PT)
├── mensagem-pastoral-en.md       ← Mensagem Pastoral (EN)
├── oracao.md                     ← Oração (PT)
├── oracao-en.md                  ← Oração (EN)
├── estudo-tematico.md            ← Estudo Temático (PT)
├── estudo-tematico-en.md         ← Estudo Temático (EN)
├── terminologias.md              ← Terminologias-Chave (PT)
├── terminologias-en.md           ← Terminologias-Chave (EN)
├── temas-controversos.md         ← Temas Controversos (PT)
├── temas-controversos-en.md      ← Temas Controversos (EN)
├── exposicao-homiletica.md       ← Pregação Homilética (PT)
└── exposicao-homiletica-en.md    ← Pregação Homilética (EN)
```

---

## 9.3 Padrão de Nomenclatura de Arquivos

| Arquivo | Convenção | Exemplo |
|---------|-----------|---------|
| Devocional | `devocional-01.md` | `genesis/01/devocional-01.md` |
| Versão EN | `{nome}-en.md` | `devocional-01-en.md` |
| Mensagem Pastoral | `mensagem-pastoral.md` | — |
| Oração | `oracao.md` | — |
| Estudo | `estudo-tematico.md` | — |
| Terminologias | `terminologias.md` | — |
| Controvérsias | `temas-controversos.md` | — |
| Homilética | `exposicao-homiletica.md` | — |

---

## 9.4 Frontmatter — Especificação Completa

Cabeçalho YAML obrigatório em cada arquivo de conteúdo:

```yaml
---
slug: "genesis-01-devocional"       # ID único, usado na URL
titulo: "Título do Conteúdo"        # Exibido no card e no artigo
tipo: "devocional"                  # Tipo (ver lista abaixo)
origem: "biblia"                    # Sempre "biblia" para este contexto
livro: "genesis"                    # Slug do livro (sem acentos, minúsculo)
capitulo: "01"                      # Dois dígitos (ex: "01", "12")
data: "2025-12-25"                  # Data de publicação (YYYY-MM-DD)
autor: "Capelão Nascente"           # Sempre este autor
readTime: "8 min de leitura"        # Estimativa manual
imageUrl: ""                        # URL de imagem (opcional, pode ser vazio)
tema_principal: "criação e ordem"   # Descrição do tema central
tags: ["mudanca", "esperanca"]      # Array de tags de Temas da Vida
---
```

### Valores Válidos para `tipo`

| Valor | Seção que Usa |
|-------|--------------|
| `devocional` | Home, Devocional Diária, Temas da Vida |
| `mensagem-pastoral` | Home, Homilia |
| `oracao` | Home, Oração, Devocional Diária, Temas da Vida |
| `estudo-tematico` | Estudos |
| `terminologias` | Estudos |
| `temas-controversos` | Estudos |
| `exposicao-homiletica` | Homilia |

### Tags Válidas para o Campo `tags`

```
amor, ansiedade, batalha, depressao, desemprego, dividas,
doenca-morte, duvida, esperanca, frustracao, futuro,
insonia, luto, medo, mudanca, perdao, separacao,
solidao, sonho, vicio
```

---

## 9.5 Pipeline de Build de Índices

### Script 1: `build-tag-index.mjs`

**Input:** Todos os arquivos `.md` em `src/content/biblia/`
**Output:** `public/data/tag-index.json`

**Processo:**
1. Percorre recursivamente todos os arquivos `.md`
2. Para cada arquivo: lê frontmatter
3. Para cada tag no array `tags`: adiciona o post ao índice dessa tag
4. Gera o JSON final

**Estrutura do Output:**
```json
{
  "ansiedade": [
    {
      "slug": "genesis-01-devocional",
      "titulo": "Quando a Vida Está Sem Forma",
      "tipo": "devocional",
      "livro": "genesis",
      "capitulo": "01"
    },
    { ... }
  ],
  "esperanca": [ ... ],
  "medo": [ ... ]
}
```

**Performance:** lookup em O(1) — `tagIndex['ansiedade']` retorna instantaneamente.

---

### Script 2: `build-oracao-index.mjs`

**Input:** Todos os arquivos `.md` com `tipo: "oracao"`
**Output:** `public/data/oracao-index.json`

**Processo:**
1. Percorre os arquivos `.md`
2. Filtra apenas `tipo === 'oracao'`
3. Ordena por livro/capítulo
4. Gera JSON otimizado para a página de Orações

---

## 9.6 Índices JSON — Descrição Completa

### `biblia-posts.json`
**Arquivo mais importante do sistema**

```json
[
  {
    "slug": "genesis-01-devocional",
    "titulo": "Quando a Vida Está Sem Forma",
    "tipo": "devocional",
    "livro": "genesis",
    "capitulo": "01",
    "data": "2025-12-25",
    "readTime": "8 min de leitura",
    "tags": ["mudanca", "esperanca"],
    "imageUrl": "",
    "path": "/src/content/biblia/genesis/01/devocional-01.md"
  },
  ...
]
```

Usado por: Homepage (seleção diária), busca geral.

---

### `tag-index.json`
Descrito acima. Usado por: Temas da Vida.

---

### `oracao-index.json`
Lista otimizada de orações. Usado por: página Oração.

---

### `structure-index.json`
Estrutura hierárquica para navegação pelo índice bíblico.

```json
{
  "genesis": {
    "nome": "Gênesis",
    "nome_en": "Genesis",
    "capitulos": ["01", "02", "03", ..., "50"],
    "tipos_por_capitulo": {
      "01": ["devocional", "mensagem-pastoral", "oracao", ...],
      "02": [...]
    }
  },
  "exodo": { ... }
}
```

Usado por: Índice bíblico sidebar em Homilia, Estudos, Devocional Diária.

---

## 9.7 Painel Administrativo (AdminPublish)

**Rota:** `/admin/publish` (protegida)
**Acesso:** Apenas usuário autenticado com flag `isAdmin`

Permite ao Capelão Nascente:
- Publicar novos conteúdos diretamente no Firebase Firestore
- (Conteúdo publicado via admin vai para nuvem, não para o repositório)

---

## 9.8 Fluxo Completo: Da Escrita à Publicação

```
MODO REPOSITÓRIO (permanente):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Capelão escreve conteúdo em Markdown
   src/content/biblia/genesis/01/devocional-01.md

2. Adiciona frontmatter com metadados

3. Roda scripts de build:
   node build-tag-index.mjs
   node build-oracao-index.mjs

4. Vite faz o build:
   npm run build
   → Gera dist/ com tudo compilado

5. Deploy para produção
   → Site atualizado com novo conteúdo

MODO FIREBASE (dinâmico/admin):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Admin acessa /admin/publish
2. Preenche formulário com conteúdo
3. Clica "Publicar"
   → Post vai direto para Firebase Firestore
4. Post disponível imediatamente via fallback do Post.jsx
```

---

## 9.9 Volume e Escala de Conteúdo

| Livro Bíblico | Capítulos | Arquivos (completo) |
|---------------|-----------|---------------------|
| Gênesis | 50 | 700 |
| Salmos | 150 | 2.100 |
| Isaías | 66 | 924 |
| ... | ... | ... |
| **Total** | **1.189** | **~16.646** |

Cada capítulo com todos os 7 tipos × 2 idiomas = 14 arquivos × 1.189 capítulos =
**16.646 arquivos de conteúdo** quando o projeto estiver 100% completo.

**Status atual:** O projeto está em crescimento contínuo — novos capítulos são
adicionados regularmente pelo Capelão Nascente.
