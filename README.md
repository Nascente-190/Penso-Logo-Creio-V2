# 🦅 Penso Logo Creio - v41.0.0 (Bilingual Stable)

> **Estado Atual:** STABLE RELEASE (BILÍNGUE & ALTA PERFORMANCE)
> **Versão:** 41.0.0
> **Data:** 30/01/2026
> **Tag:** `v41.0.0-bilingual-stable`

Esta versão marca um marco histórico no projeto **Penso Logo Creio**. O sistema agora é **totalmente bilíngue (Português/Inglês)** e conta com otimizações profundas de performance para garantir uma experiência instantânea ao usuário.

## 🌟 Principais Novidades (v41)

### 1. 🇺🇸 Sistema Bilíngue Completo
O site agora suporta **Inglês** nativamente em todas as suas seções.
*   **Troca Instantânea:** Um botão flutuante global permite alternar o idioma em qualquer página sem recarregar o navegador.
*   **Conteúdo Adaptável:**
    *   **Home:** Títulos, categorias e resumos traduzidos na vitrine.
    *   **Orações:** Versículos diários (ex: Mateus 6:33) e preces traduzidas.
    *   **Estudos:** Mensagens de instrução e conteúdo editorial em inglês.
    *   **Bíblia:** Navegação completa (Livros, Testamentos) e texto bíblico traduzido.

### 2. ⚡ Performance: "Zero-Reload"
Implementamos uma nova arquitetura de cache na página inicial (`Home.jsx`).
*   **Como era:** Ao trocar o idioma, o site baixava todos os dados novamente (tela "Sincronizando...").
*   **Como ficou:** O site baixa os dados **uma única vez**. A troca de idioma reprocessa o texto instantaneamente na memória do dispositivo. Resultado: transição imperceptível (< 100ms).

### 3. 🛠️ Build System Inteligente
O sistema de construção do site (`build-biblia-cache.mjs`) foi reescrito.
*   Agora ele pré-processa não apenas o conteúdo em português, mas também busca, converte e armazena o **conteúdo em inglês (HTML)** diretamente no cache JSON.
*   Isso garante que o frontend não precise fazer requisições extras para mostrar conteúdo traduzido.

### 4. 📚 Escala de Conteúdo
*   **Volume:** O projeto agora gerencia mais de **16.800 arquivos de conteúdo** (Bíblia, Devocionais, Estudos) com suporte a tradução e indexação otimizada.

## 📂 Estrutura de Segurança

Para garantir a integridade do projeto após 2 anos de desenvolvimento, esta versão foi "congelada" em backups de segurança imutáveis.

### Pontos de Recuperação
*   **Branch de Segurança:** `backup/release-v41`
    *   Contém o código exato da versão 41.0.0. Use esta branch se precisar restaurar o sistema para este estado estável.
*   **Tag:** `v41.0.0-bilingual-stable`
    *   O "carimbo" oficial desta versão no histórico do Git.

### Trabalho em Andamento
Para desenvolvimento de novas funcionalidades (pós-v41), utilize a branch de iteração:
*   **Branch:** `work/v42-iteration`

---

## 🚀 Como Rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Gerar build de produção
npm run build
```

## 📝 Changelog Técnico
- **feat(i18n):** Implementação completa do `useLanguage` hook com event listener customizado.
- **refactor(Home):** Separação de `rawData` (cache) e `postsHome` (UI) para otimização React.
- **fix(UI):** Remoção de botões duplicados de tradução em `CalendarioNovo` e `TextoBiblico`.
- **chore(git):** Remoção de `public/data/biblia-posts.json` do versionamento para reduzir tamanho do repo.

---
*Penso Logo Creio — Teologia, Fé e Vida.*
