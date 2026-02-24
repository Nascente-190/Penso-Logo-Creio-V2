# 01 — VISÃO GERAL DO PROJETO

---

## 1.1 Identidade e Missão

**Nome:** Penso Logo Creio
**Slogan:** "Teologia para a vida. Fé que pensa. Razão que crê."
**Referência Filosófica:** "Cogito, ergo sum" de Descartes → adaptado para "Cogito, ergo credo"
**Organização:** Capelania Nascente
**Capelão:** Capelão Nascente (autor de todo o conteúdo)

O ministério se posiciona no cruzamento entre **fé e razão** — oferecendo conteúdo
teológico de profundidade acadêmica, mas com linguagem pastoral acessível ao cristão
contemporâneo. A identidade visual litúrgica (dourado sobre escuro) reforça a seriedade
e reverência do propósito.

---

## 1.2 Propósito do Site

O Penso Logo Creio serve como um **ministério digital de capelania** com os seguintes objetivos:

1. **Formação espiritual diária** — conteúdo novo a cada amanhecer
2. **Educação teológica** — estudos profundos sobre terminologias e temas
3. **Suporte pastoral** — conteúdo específico para momentos de crise (Temas da Vida)
4. **Leitura bíblica sistemática** — plano anual com acompanhamento
5. **Declaração de fé** — o Credo como ato de afirmação espiritual
6. **Comunidade** — contato pastoral e presença no Instagram

---

## 1.3 Stack Tecnológica

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Framework UI | React | 19.2.3 |
| Roteamento | React Router | v7 |
| Build | Vite | — |
| Estilização | Tailwind CSS + CSS puro | — |
| Backend/DB | Firebase Firestore | — |
| SEO | React Helmet | — |
| Conteúdo | Markdown + Frontmatter | — |
| Sanitização HTML | DOMPurify | — |
| Formulário Contato | Zoho Forms (embed) | — |
| Hospedagem | (Não identificada — produção) | — |
| Deploy Branch | main | — |

---

## 1.4 Linguagens e Formatos

- **JavaScript (JSX)** — lógica de todos os componentes
- **CSS** — estilização personalizada (além do Tailwind)
- **Markdown (.md)** — fonte primária de todo o conteúdo
- **JSON** — índices de performance para busca e filtragem
- **YAML Frontmatter** — metadados de cada peça de conteúdo

---

## 1.5 Histórico de Versões Recentes

| Versão | Data | Principais Mudanças |
|--------|------|---------------------|
| v52.0 | 2026-02-21 | SEO com Helmet (títulos dinâmicos), correção bilíngue EN, legibilidade do Credo |
| v51.0 | 2026-02-20 | Tradução bilíngue do Credo (PT/EN), swipe mobile no Leitor Bíblico |
| v50.0 | 2026-02-19 | Refinamento teológico do Credo Apostólico |
| v49.7 | — | TextoBiblico.jsx — flipbook, responsividade mobile |
| v45.x | — | Plano de Leitura Bíblica (localStorage `plano_v45`) |
| v23.1 | — | AppRoutes.jsx — lazy loading, Suspense, rotas protegidas |

---

## 1.6 Volume de Conteúdo

| Recurso | Quantidade |
|---------|-----------|
| Livros da Bíblia cobertos | 66 |
| Capítulos totais | 1.189 |
| Tipos de conteúdo por capítulo | 7 |
| Total de peças de conteúdo | ~8.323+ |
| Idiomas | 2 (Português + Inglês) |
| Temas de vida | 20 |
| Itens do menu principal | 10 |
| Rotas totais | 18 |

---

## 1.7 Modelo de Monetização e Acesso

O site opera atualmente com **acesso totalmente gratuito e sem cadastro**.

- Nenhum conteúdo é paywalled
- Nenhum cadastro é exigido para leitura
- O progresso do Plano de Leitura é salvo no localStorage do navegador
- **Plano futuro:** Implementação de sistema de cadastro de usuários para
  sincronização de progresso entre dispositivos

---

## 1.8 Público-Alvo

- Cristãos brasileiros (e lusófonos) de todas as denominações
- Pessoas em crise espiritual ou emocional buscando suporte pastoral
- Estudantes de teologia
- Pastores, capelães e líderes religiosos
- Falantes de inglês (suporte EN completo)
