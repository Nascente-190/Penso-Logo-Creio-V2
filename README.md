# 🦅 Penso Logo Creio — Technical Documentation (v48.0)

> **Status:** FINAL & SECURED
> **Version:** v48.0 (Definitive System Snapshot)
> **Tag:** `v48.0-FINAL-SNAPSHOT`
> **Release Date:** February 05, 2026

---

## 🛠 Project Architecture

**Penso Logo Creio** is a high-performance, static-first web application designed for theological dissemination. It utilizes a modern JAMstack architecture to ensure speed, security, and scalability.

### Core Stack
*   **Frontend Runtime:** [Vite](https://vitejs.dev/) (v5.x) - Utilized for rapid development and optimized production builds.
*   **UI Framework:** [React](https://reactjs.org/) (v18.x) - Component-based architecture for modular interface design.
*   **Styling Engine:** [Tailwind CSS](https://tailwindcss.com/) (v3.x) - Utility-first CSS framework for consistent, responsive design systems.
*   **Routing:** React Router DOM - Client-side routing for seamless navigation.

### Automation & Backend Logic
The project employs a sophisticated Python-based automation suite (`Automation Engine`), formerly "Spurgeon Engine", for content generation and management.
*   **Language:** Python 3.10+
*   **AI Integration:** DeepSeek API (via localized scripts) for theological content translation and formatting.
*   **Markdown Processing:** Automated generation of devotionals, bible studies, and sermon outlines directly into the frontend content structure.

---

## 📂 Directory Structure

A high-level overview of the repository's technical organization:

```bash
/src
  ├── /assets          # Static assets (optimized images, icons)
  ├── /components      # Reusable React components (ShareBar, Header, Footer)
  ├── /contexts        # React Context API providers (Theme, Auth)
  ├── /data            # JSON/JS data sources for static content hydration
  ├── /pages           # Route-level components (Home, Post, Category)
  └── /styles          # Global styles and Tailwind directives
/public                # Publicly accessible assets (robots.txt, manifest)
/scripts               # Python automation utilites (External to build process)
```

---

## 🚀 Deployment & Build Pipeline

The application is configured for atomic deployments.

### Local Development
```bash
npm install   # Install dependencies
npm run dev   # Start HMR development server
```

### Production Build
```bash
npm run build # Generate optimized static assets in /dist
npm run preview # Test production build locally
```

**Optimization Protocol:**
The build process includes tree-shaking, code-splitting, and asset minification to ensure specific performance budgets are met.

---

## 🛡️ Backup & Integrity Protocol (v48.0)

This release (`v48.0`) serves as a comprehensive **System State Snapshot**.

*   **Objective:** Full preservation of the codebase integrity.
*   **Branch Strategy:** This backup resides in the protected branch `backup/v48.0-final-snapshot`.
*   **Tagging Convention:** SemVer-compliant tagging for historical traceability (`v48.0-FINAL-SNAPSHOT`).
*   **Content Hash:** All files are strictly versioned to prevent "bit rot" or accidental data loss during the next development cycle.

---

### © 2026 Capelania Nascente
*Engineering Logic & Theological Faith.*


## v49.0 (Em Andamento)
- Foco: Corrigir bug visual de sobreposição (Botão Tradução vs Voltar) no mobile.


## v49.0 - Reinício Íntegro (LFS Ativado)
- Data: 05/02/2026
- Descrição: Histórico reestruturado para suportar arquivos grandes (LFS) mantendo integridade total.
- Status: Branch de Segurança.
