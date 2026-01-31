# 🦅 Penso Logo Creio — Project Finished & Refined (v44.0)

> **Status:** COMPLETED & REFINED
> **Version:** v44.0 (Snapshot Integral)
> **Tag:** `v44.0-SNAPSHOT-RESTORE-POINT`
> **Release Date:** January 31, 2026

---

## 📜 O Manifesto: Fé e Razão
**"Penso Logo Creio"** não é apenas um sistema digital; é um santuário de interseção entre a profundidade teológica e a excelência tecnológica.

Nascido da necessidade de harmonizar a tradição reformada com a fluidez da era digital, este projeto se ergue sobre dois pilares:
1.  **Sola Scriptura**: A centralidade inegociável do texto sagrado.
2.  **Excelência Estética**: A crença de que a Beleza é um reflexo da Glória de Deus.

> *"Há abismos na alma que só a Graça preenche, e silêncios que só Deus compreende."*

---

## 🌟 Funcionalidades Premium

### 1. 🇺🇸 Sistema Bilíngue Nativo (True Bilingual)
O sistema oferece uma experiência de imersão total em **Português** e **Inglês**.
-   **Zero-Reload Switching**: Troca de idioma instantânea (<50ms) sem recarregar a página, graças à arquitetura de cache de memória.
-   **Conteúdo Espelhado**: De parágrafos devocionais a versículos bíblicos complexos, tudo é renderizado dinamicamente no idioma escolhido.

### 2. 📜 Plano de Leitura Anual (Interactive Calendar)
Uma ferramenta robusta para a disciplina espiritual diária.
-   **Controle Total**: Capítulos iniciam sempre colapsados para uma interface limpa.
-   **Interação Tátil**: Feedback visual rico ao marcar progresso.
-   **Ícone Temático**: O ícone de **Pergaminho (Scroll)** reforça a identidade histórica.

### 3. book: Leitor Bíblico Imersivo (Flipbook)
-   **Design Dourado**: Inspirado em manuscritos antigos, com tipografia *serif* (Cormorant Garamond) sobre fundo escuro premium.
-   **Navegação Fluida**: Transições suaves entre livros e capítulos.

### 4. 🕍 Arquitetura de Navegação Otimizada
A **Navbar** foi cuidadosamente orquestrada para guiar a jornada do usuário:
1.  **Home** (A Porta de Entrada)
2.  **Homily & Studies** (O Alimento Sólido)
3.  **Daily Devotional** (O Pão Diário)
4.  **Life Themes** (A Aplicação Prática)
5.  **Prayer** (O Clamor)
6.  **Bible** (A Fonte)
7.  **Reading Plan** (A Disciplina)
8.  **Contact** (A Comunhão - *Separado para distinção visual*)

---

## 🛠️ Arquitetura Técnica

Este projeto é um monólito moderno de alta performance, construído sobre a stack **React + Vite**.

| Componente | Tecnologia | Detalhe |
| :--- | :--- | :--- |
| **Core** | React 18 | Hooks customizados (`useLanguage`, `useScrollTop`) |
| **Bundler** | Vite 5 | Build otimizado com *code-splitting* agressivo |
| **Estilo** | TailwindCSS | Design System customizado (Paleta `Gold/Dark`) |
| **Dados** | Static JSON | Carregamento O(1) com hash-maps pré-compilados |
| **Segurança** | Git Tags | Versionamento semântico rigoroso (`v43.0`) |

### Otimizações de Performance
*   **Lazy Loading**: Componentes pesados (como o Flipbook) só carregam sob demanda.
*   **Asset Precaching**: Imagens e fontes críticas são pré-carregadas.
*   **State Localization**: O estado global é minimizado para evitar re-renders desnecessários.

---

## 🚀 Instalação e Execução

Para rodar este artefato em seu ambiente local:

```bash
# 1. Clonar o repositório
git clone https://github.com/nascente-pensologocreio/Penso-Logo-Creio..git

# 2. Entrar na pasta
cd Penso-Logo-Creio

# 3. Instalar dependências (Engine)
npm install

# 4. Iniciar o servidor de desenvolvimento (Localhost)
npm run dev
```

### Build de Produção
Para gerar a versão otimizada para deploy:

```bash
npm run build
# Os arquivos estáticos estarão na pasta /dist
```

---
## 🚀 Atualizações Recentes (v44.0)

### 1. 📧 Novo Sistema de Contato (Zoho Forms)
Substituímos o formulário antigo por uma integração robusta via **Zoho Forms**:
-   **Embed Seguro**: Utilização de `iframe` isolado para máxima segurança.
-   **Design Integrado**: Remoção de bordas e fundos para fusão perfeita com o layout "Dark/Gold".
-   **Notificações Reais**: Configuração de templates de e-mail dinâmicos (`${zf:SingleLine}`) garantindo que as mensagens cheguem completas.

### 2. 🔍 SEO Profissional (Google Search Console)
Implementação de validação de propriedade via **DNS (Registro.br)**:
-   **Verificação de Domínio**: Cobertura total (`www`, `non-www`, `https`).
-   **Monitoramento**: Site oficialmente indexado e pronto para relatórios de performance de busca.

---

## 🛡️ Integridade e Segurança

Este projeto atingiu seu estado de **Conclusão (Finished)**.
Qualquer alteração futura deve ser feita em *branches* de iteração, preservando a integridade da tag `v43.0`.

*   **Branch Mestra:** `main` (Produção)
*   **Ponto de Restauração:** `backup/v43-snapshot-integrado`
*   **Assinatura Digital:** `v43.0-SNAPSHOT-RESTORE-POINT`

---

### © 2026 Capelania Nascente
*Desenvolvido com fé e razão.*
