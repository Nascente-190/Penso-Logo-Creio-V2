# Penso Logo Creio - Plataforma Web (v2.5 Stable)

**Versão:** 2.5 (Estabilização & Overhaul Admin)
**Data do Snapshot:** 05/02/2026
**Tag de Segurança:** `v2.5-BOTAO-SALVADOR`

---

## 📋 Visão Geral do Estado Atual
Este repositório contém a versão estabilizada e otimizada da plataforma "Penso Logo Creio". Esta versão marca um ponto de inflexão no projeto, onde uma faxina massiva de código legado foi realizada (**-31.577 linhas**) e novas capacidades de UI/UX foram implementadas no painel administrativo.

## 🚀 Principais Alterações & Funcionalidades (v2.5)

### 1. Infraestrutura & Limpeza (The "Faxina")
- **Remoção de Legado:** Eliminação completa de arquivos de backup antigos, scripts orfãos (`optimize-tags.sh`) e JSONs redundantes na raiz.
- **Otimização:** O sistema agora opera apenas com os assets essenciais, resultando em builds mais rápidos e menor pegada de armazenamento.
- **Padronização:** Estrutura de diretórios higienizada.

### 2. Módulo Admin (/admin/publish)
O painel de publicação sofreu um overhaul visual e funcional completo:
- **UI Animada:** Implementação de CSS com transições suaves e efeitos visuais modernos para melhor experiência de autoria.
- **Funcionalidades Vastas:** Otimização dos formulários de entrada para Devocionais e Mensagens Pastorais.
- **Feedback Visual:** Efeitos de hover, focus e loading states refinados.

### 3. Front-end Público & Responsividade
- **Página Bíblia:** Correção crítica de responsividade. O layout agora se adapta fluidamente a dispositivos móveis (foco no Poco X6 e similares), eliminando quebras horizontais.
- **Calibração Tipográfica:** Ajuste fino no `line-height`, `font-size` e espaçamentos (padding/margin) de todos os posts para garantir legibilidade máxima.
- **CSS Mobile:** Refatoração do `responsive-mobile.css` para tratar edge-cases de resoluções.

---

## 🛡️ Protocolo de Segurança: O "Botão Salvador"

Em caso de falha catastrófica no desenvolvimento futuro, esta versão foi "congelada" e etiquetada.

**Para restaurar o sistema IMEDIATAMENTE para este estado seguro:**

```bash
# 1. Trazer a tag segura
git checkout v2.5-BOTAO-SALVADOR

# 2. (Opcional) Criar uma nova branch a partir dela para trabalhar
git checkout -b hotfix-restauracao-emergencia
```

---

## 🛠️ Stack Tecnológica
- **Front-end:** React (Vite)
- **Estilização:** CSS3 (Animações customizadas + Responsividade)
- **Backend/DB:** Firebase (Firestore & Auth)
- **Deploy:** Firebase Hosting

## 📦 Estrutura de Pastas (Resumo)
- `/src/pages`: Componentes de rota (Admin, Biblia, Home).
- `/src/styles`: Arquivos CSS globais e modulares.
- `/src/modules`: Lógica de negócio (carregamento Firestore).

---

> *"Penso, logo creio."* - Sistema estabilizado por Capelão Nascente.
