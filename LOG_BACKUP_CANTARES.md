# REGISTRO DE BACKUP E REFATORAÇÃO: CÂNTICOS PARA CANTARES
---------------------------------------------------------
DATA: 09/02/2026
AUTOR: Capelão Nascente
TAG DE SEGURANÇA: backup-refactor-cantares-09-02-26
BRANCH DE ORIGEM: correcao-canticos-para-cantares-8-caps-accordion-biblia-09-02-2026

## RESUMO TÉCNICO
Este backup consolida a migração estrutural e teológica do livro de Cânticos para "Cantares".

## ALTERAÇÕES REALIZADAS
1.  **Estrutura de Diretórios**: 
    - Renomeação completa de 'src/content/biblia/canticos' para 'src/content/biblia/cantares'.
    - Remoção definitiva dos arquivos antigos da pasta 'canticos'.

2.  **Conteúdo**:
    - Consolidação dos 8 capítulos do livro.
    - Migração de Devocionais, Estudos Temáticos, Homilética e Orações para a nova estrutura.

3.  **Dados e Índices (Accordion)**:
    - Atualização dos arquivos JSON (structure-index, tag-index, oracao-index) para reconhecer a chave 'cantares'.

## COMO RESTAURAR ESTE PONTO
Caso seja necessário voltar para este estado exato, utilize o comando:
git checkout backup-refactor-cantares-09-02-26
