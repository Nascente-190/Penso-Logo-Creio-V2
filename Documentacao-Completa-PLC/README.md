# DOSSIÊ COMPLETO — PENSO LOGO CREIO
## Documentação Investigativa de Projeto

**Data da análise:** 24 de fevereiro de 2026
**Analista:** Claude Sonnet 4.6 (Anthropic)
**Versão do site analisada:** v52.0
**Branch ativo:** dev/pos-v52-2026-02-21

---

## Sobre este Dossiê

Este documento é o resultado de uma análise investigativa completa e exclusivamente leitura
do site **Penso Logo Creio** (pensologocreio.com.br), um ministério digital de capelania
cristã operado pela Capelania Nascente. Nenhum arquivo do projeto foi modificado durante
a investigação.

---

## Índice Geral

| Arquivo | Conteúdo |
|--------|----------|
| `01-Visao-Geral.md` | Missão, identidade, stack tecnológica e visão de produto |
| `02-Arquitetura-Tecnica.md` | Estrutura de arquivos, componentes, roteamento e build |
| `03-Navegacao-e-Rotas.md` | Todas as rotas, navbar, links e estados ativos |
| `04-Sistema-Conteudo-Diario.md` | Algoritmo de rotação diária, padrão Z, caching |
| `05-Secoes-do-Site.md` | Análise funcional de cada seção do menu |
| `06-Biblia-e-Plano-de-Leitura.md` | Módulo bíblico completo e plano de leitura anual |
| `07-Design-System.md` | Paleta de cores, tipografia, animações e identidade visual |
| `08-Recursos-Especiais.md` | Bilingue, Credo, SEO, responsividade, acessibilidade |
| `09-Gestao-de-Conteudo.md` | Pipeline de conteúdo: Markdown → JSON → Exibição |
| `10-SEO-e-Performance.md` | Otimizações de SEO, performance e infraestrutura |
| `11-Prompts-Veo3.md` | Prompts completos para geração de vídeos com Veo 3 |
| `12-Jornada-do-Usuario.md` | Fluxos completos da experiência do usuário |

---

## Resumo Executivo

O **Penso Logo Creio** é um ministério digital sofisticado que combina:

- **8.323+ peças de conteúdo teológico** (66 livros × 1.189 capítulos × 7 tipos)
- **Rotação diária automática** de 3 conteúdos por algoritmo determinístico
- **Bíblia Sagrada completa** em PT (ACF) e EN (KJV)
- **Plano de leitura bíblica anual** com 1, 2 ou 3 anos
- **20 temas de vida** com filtros e busca por tag
- **Credo Apostólico** bilíngue com latim teológico
- **Sistema bilingue** PT/EN com troca instantânea
- **Design elegante e litúrgico** com paleta dourada sobre escuro

O site foi construído com React 19, Vite, Firebase e um sistema de conteúdo baseado
em arquivos Markdown com indexação JSON estática, garantindo performance excepcional.

---

## Contato do Ministério

- **Site:** pensologocreio.com.br
- **E-mail:** nascente@pensologocreio.com.br
- **Instagram:** @pensologocreio.capelaonascente
- **Organização:** Capelania Nascente
