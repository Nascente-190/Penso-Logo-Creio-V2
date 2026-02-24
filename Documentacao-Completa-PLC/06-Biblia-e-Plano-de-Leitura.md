# 06 — BÍBLIA SAGRADA E PLANO DE LEITURA BÍBLICA

---

## 6.1 BÍBLIA SAGRADA — Módulo de Leitura

**Rota:** `/texto-biblico`
**Arquivo:** `src/pages/TextoBiblico.jsx` (v49.7)

### Descrição
Módulo de leitura bíblica completa com toda a Bíblia disponível em dois idiomas,
com interface elegante e efeito de flipbook ao trocar capítulos.

---

### 6.1.1 Versões Disponíveis

| Idioma | Versão | Arquivo |
|--------|--------|---------|
| Português | ACF — Almeida Corrigida Fiel | `public/data/pt_acf.json` |
| Inglês | KJV — King James Version | `public/data/en_kjv.json` |

A versão exibida muda automaticamente com o botão de idioma do site.

---

### 6.1.2 Categorias de Livros (Dropdown)

O seletor de livro organiza os 66 livros em 10 categorias:

| # | Categoria | Livros |
|---|-----------|--------|
| 1 | Pentateuco (Torá) | Gênesis, Êxodo, Levítico, Números, Deuteronômio |
| 2 | Livros Históricos | Josué, Juízes, Rute, 1-2 Samuel, 1-2 Reis, 1-2 Crônicas, Esdras, Neemias, Ester |
| 3 | Livros Poéticos e Sabedoria | Jó, Salmos, Provérbios, Eclesiastes, Cantares |
| 4 | Profetas Maiores | Isaías, Jeremias, Lamentações, Ezequiel, Daniel |
| 5 | Profetas Menores | Oséias → Malaquias (12 livros) |
| 6 | Evangelhos | Mateus, Marcos, Lucas, João |
| 7 | História da Igreja Primitiva | Atos dos Apóstolos |
| 8 | Epístolas Paulinas | Romanos → Filemom (13 livros) |
| 9 | Epístolas Gerais | Hebreus, Tiago, 1-2 Pedro, 1-2-3 João, Judas |
| 10 | Livro Profético | Apocalipse |

---

### 6.1.3 Interface e Navegação

**Seleção:**
1. Dropdown de Livro → seleciona a categoria → seleciona o livro
2. Dropdown de Capítulo → seleciona o número do capítulo
3. Conteúdo carrega com animação flipbook

**Navegação por capítulo:**
- Botão "← Capítulo Anterior"
- Botão "Próximo Capítulo →"
- Cada clique dispara animação flipbook (frente ou trás)

**Layout de texto:**
- Versículos numerados em dourado
- Texto em duas colunas (desktop) → coluna única (mobile)
- Botão "Voltar ao Topo" aparece após scroll

---

### 6.1.4 Efeito Flipbook

A característica mais marcante do módulo:
- Ao trocar de capítulo, a página "vira" como um livro físico
- Animação CSS com perspectiva 3D
- Direção muda conforme avança (→) ou recua (←)
- Dura ~400ms, suave e elegante

---

### 6.1.5 Responsividade

| Dispositivo | Layout |
|-------------|--------|
| Desktop (>1024px) | Duas colunas + dropdowns lado a lado |
| Tablet (768-1024px) | Duas colunas + dropdowns empilhados |
| Mobile (<768px) | Coluna única + navegação simplificada |

Suporte a swipe mobile: deslizar para esquerda/direita troca de capítulo.

---

## 6.2 PLANO DE LEITURA BÍBLICA ANUAL

**Rota:** `/calendario`
**Arquivo:** `src/pages/CalendarioNovo.jsx`

### Descrição
Sistema completo de acompanhamento de leitura bíblica anual com três modalidades
de plano, calendário visual interativo, leitura integrada e bloco de anotações.

---

### 6.2.1 Planos Disponíveis

| Plano | Duração | Ritmo |
|-------|---------|-------|
| 1 Ano | 365 dias | ~3-4 capítulos/dia |
| 2 Anos | 730 dias | ~1-2 capítulos/dia |
| 3 Anos | 1.095 dias | ~1 capítulo/dia |

O usuário seleciona o plano ao acessar pela primeira vez. A escolha fica salva.

**Fonte de dados:** `public/data/plans/plano_anual.json`

---

### 6.2.2 As Três Abas

#### Aba 1 — Leitura
- Exibe o texto bíblico completo dos capítulos do dia selecionado
- Inclui leituras complementares para aprofundamento
- Botão de cópia (📋) para copiar a referência do dia
- Navegação: botões "Dia Anterior" / "Próximo Dia"
- Contador de leituras: "3 capítulos hoje"

#### Aba 2 — Cronograma
- Grade visual de todos os dias do plano
- Cada célula = um dia = número do dia + referência
- Clique num dia qualquer → abre aquele dia na aba Leitura
- Indica o dia atual e os dias já lidos (marcação de progresso)
- Permite pular para qualquer ponto do plano

#### Aba 3 — Bloco de Anotações
- Editor de texto livre para reflexões pessoais
- **14 opções de cor de fundo** (personalizável)
- **14 opções de cor de texto** (personalizável)
- Notas salvas em localStorage por dia

---

### 6.2.3 Persistência de Dados (localStorage)

```
Chave: 'plano_v45'
Valor: {
  planoSelecionado: "1ano" | "2anos" | "3anos",
  diaAtual: 42,
  diasConcluidos: [1, 2, 3, ..., 41],
  anotacoes: {
    "dia_1": "texto da anotação...",
    "dia_42": "..."
  },
  coresFundo: { "dia_1": "#1a1a2e", ... },
  coresTexto: { "dia_1": "#D4AF37", ... }
}
```

### Aviso Importante ao Usuário
> **O progresso é salvo no cache do navegador (localStorage).**
> Se o usuário limpar o cache, os dados são perdidos.
> Se trocar de navegador ou dispositivo, o progresso NÃO é sincronizado.
> **Solução planejada:** sistema de cadastro e sincronização em nuvem (em desenvolvimento).

---

### 6.2.4 Funcionalidades Adicionais

**Dark/Light Mode Toggle:**
- Botão para alternar entre tema escuro e claro
- Específico desta página (não afeta o resto do site)

**Leitura Complementar:**
- Além dos capítulos principais do dia, sugere passagens relacionadas
- Para leitores que desejam aprofundar

**Responsividade:**
- Mobile: abas empilhadas, calendário em grade menor
- Toque/Swipe suportado para navegar entre dias

---

### 6.2.5 Fluxo Completo do Usuário — Plano de Leitura

```
1. Acessa /calendario pelo menu (item verde ★)
2. Seleciona o plano: 1 Ano
3. Aba "Cronograma" → vê o calendário visual com todos os 365 dias
4. Dia atual está destacado
5. Clica no dia atual → vai para aba "Leitura"
6. Texto dos capítulos do dia aparece
7. Lê os capítulos
8. Vai para aba "Bloco de Anotações"
9. Digita uma reflexão, escolhe cor dourada para o texto
10. Fecha o site
11. Volta amanhã → progresso mantido, próximo dia disponível
```
