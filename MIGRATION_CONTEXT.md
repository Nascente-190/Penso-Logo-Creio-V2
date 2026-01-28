# Contexto de Migração e Estado Atual (v29.0)

> **Data:** 26/01/2026
> **Branch Atual:** `SEGURANCA-v29-CONTINUACAO`
> **Origem:** Migração do projeto `PensoLogoCreio-RESPONSIVIDADE`

Este arquivo serve como **memória de transferência** para a continuidade do trabalho neste diretório.

## ✅ O Que Foi Feito (Resumo)
1.  **Migração Completa**: O código legado foi substituído pelo novo código React/Vite responsivo.
2.  **Backup de Segurança ("Botão Salvador")**:
    *   Tag: `BOTAO-SALVADOR-V29-MIGRACAO` (Estado puro pós-migração).
    *   Branch Snapshot: `SNAPSHOT-V29-MIGRACAO-RESPONSIVA-COMPLETA`.
3.  **Configurações Preservadas**: Git, Firebase, Registro.br (tudo conectado ao ambiente oficial).
4.  **Correções Recentes (Pós-Migração)**:
    *   **NavBar**: Item "Calendário" renomeado para "📖 Leitura Diária".
    *   **Performance**: Removido preload inválido (`Mockup-da-Homepage-lg.webp`) do `index.html` para limpar erros de console.
    *   **Mobile Crash Fix**: Simplificação agressiva do CSS (`responsive-mobile.css`) no componente de leitura (pergaminho) para evitar travamentos no Edge Mobile (removido sombras e imagens de fundo pesadas).
    *   **Assets**: Atualizada imagem `indice-biblico-mobile.webp` para versão otimizada.

## 🚧 Estado Atual
*   **Você está na branch:** `SEGURANCA-v29-CONTINUACAO`.
*   **Próximo Passo:** Continuar a depuração do comportamento mobile (especificamente Edge) e validação dos cards da Home.

## 🛠 Comandos Úteis
*   Rodar projeto: `npm run dev`
*   Build: `npm run build`
*   Deploy (quando seguro): `npm run build && firebase deploy`

---
*Este documento foi gerado automaticamente para garantir que a IA saiba exatamente onde paramos.*
