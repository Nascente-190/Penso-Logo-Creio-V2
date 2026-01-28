# v29.0: Penso Logo Creio - Migração Responsiva Completa

> **Estado Atual:** REFINAMENTO UI & BACKUP INDEPENDENTE
> **Versão:** 30.0.0 (UI Premium / Contato / Índice Bíblico)
> **Data:** 28/01/2026

Este repositório contém agora a versão oficial e modernizada do projeto **Penso Logo Creio**, resultante da fusão bem-sucedida entre o conteúdo legado e a nova estrutura de código responsivo.

## 🛡️ Arquitetura de Segurança e Recuperação

Para garantir a segurança absoluta do processo de migração, foram estabelecidos pontos de restauração imutáveis no GitHub. Use estas referências para navegar ou recuperar o projeto.

### 1. 🛑 O "Botão Salvador" (Snapshot de Segurança)
Este é o ponto exato da migração, contendo todo o código novo sem nenhuma alteração posterior. É o seu porto seguro.
*   **Branch:** `SNAPSHOT-V29-MIGRACAO-RESPONSIVA-COMPLETA`
*   **Tag:** `BOTAO-SALVADOR-V29-MIGRACAO`
*   **Commit:** "feat: MIGRACAO COMPLETA RESPONSIVA - V29.0 (Botão Salvador)"
*   **Objetivo:** Backup intocável. Não deve receber novos commits.

### 3. 🎨 Branch de Refinamento UI (v30.0)
Este backup contém as melhorias visuais solicitadas em 28/01/2026.
*   **Branch:** `backup/v30-ui-refinements`
*   **Tag:** `v30.0-REFIMANENTO-UI`
*   **Alterações:**
    *   Novo Índice Bíblico (2 colunas, sem acordeão, sempre visível).
    *   Cores "Premium" e "Papel" para modos Dark/Light no Calendário.
    *   Página de Contato simplificada (Apenas E-mail) com nova citação.
    *   Ajustes de UX na navegação de capítulos.

## 📁 Detalhes da Migração (v29.0)

A versão 29.0 realizou um "transplante" completo de tecnologia mantendo a identidade do projeto:

*   **Infraestrutura Mantida:**
    *   Conexão GitHub (`nascente-pensologocreio/Penso-Logo-Creio.`)
    *   Hospedagem Firebase (`pensologocreio-id-firebase`)
    *   Banco de Dados Firestore (Devocionais/Bíblia/Estudos)
*   **Novo Motor (Código):**
    *   Interface totalmente responsiva (Mobile/Desktop)
    *   React + Vite Moderno
    *   Sistema de Calendário/Plano de Leitura integrado
    *   +4800 arquivos de conteúdo migrados com sucesso

## 🚀 Como Trabalhar

**Para continuar desenvolvendo (Padrão):**
```bash
git checkout SEGURANCA-v29-CONTINUACAO
npm run dev
```

**Para acionar o "Botão Salvador" (Emergência):**
```bash
git checkout BOTAO-SALVADOR-V29-MIGRACAO
```

---
*Documentação gerada automaticamente após protocolo de segurança bem-sucedido.*
