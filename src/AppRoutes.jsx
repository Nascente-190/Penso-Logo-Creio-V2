// src/AppRoutes.jsx
// Versão v22.4 — SNAPSHOT FINAL DE SEGURANÇA + LEITOR BÍBLICO (JSON)
// Proteção de Rotas com Firebase Auth e Custom Admin Claim

import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { useAuth } from "./firebase/useAuth"; // 🛡️ A sua nova chave eletrónica

// Imports das páginas (Lazy Loading)
const LayoutPrincipal = lazy(() => import("./layouts/LayoutPrincipal.jsx"));
const Home = lazy(() => import("./pages/Home.jsx"));
const CaminhoDasEscrituras = lazy(() => import("./pages/CaminhoDasEscrituras.jsx"));
const EscadariaDoConhecimento = lazy(() => import("./pages/EscadariaDoConhecimento.jsx"));
const DevocionalDiaria = lazy(() => import("./pages/DevocionalDiaria.jsx"));
const TemasDaVida = lazy(() => import("./pages/TemasDaVida.jsx"));
const Contato = lazy(() => import("./pages/Contato.jsx"));
const Post = lazy(() => import("./pages/Post.jsx"));
const PostPage = lazy(() => import("./pages/PostPage.jsx"));
const Oracoes = lazy(() => import("./pages/Oracoes.jsx"));
const Biblioteca = lazy(() => import("./pages/Biblioteca.jsx"));
const TextoBiblico = lazy(() => import("./pages/TextoBiblico.jsx")); // 📖 Novo módulo independente (JSON)
const CalendarioNovo = lazy(() => import("./pages/CalendarioNovo.jsx"));
const Login = lazy(() => import("./pages/Login.jsx")); // 🛡️ Nova rota de login
const AdminPublish = lazy(() => import("./pages/AdminPublish.jsx"));
const PaginaNaoEncontrada = lazy(() => import("./pages/PaginaNaoEncontrada.jsx"));

function PageFallback() {
  return (
    <div style={{
      minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center",
      backgroundColor: "#010b0a", color: "#D4AF37", fontFamily: "'Playfair Display', serif",
      fontSize: "1.3rem", textAlign: "center", padding: "0 1.5rem"
    }}>
      A validar acesso seguro...
    </div>
  );
}

export default function AppRoutes() {
  const { isAdmin, loading } = useAuth(); // 🛡️ Monitora a identidade do utilizador

  // Enquanto o Firebase verifica quem é você, exibimos o fallback
  if (loading) return <PageFallback />;

  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<LayoutPrincipal />}>
          <Route index element={<Home />} />
          <Route path="caminho-das-escrituras" element={<CaminhoDasEscrituras />} />
          <Route path="escadaria-do-conhecimento" element={<EscadariaDoConhecimento />} />
          <Route path="devocional-diaria" element={<DevocionalDiaria />} />
          <Route path="temas-da-vida" element={<TemasDaVida />} />
          <Route path="temas-da-vida/:tag" element={<TemasDaVida />} />
          <Route path="contato" element={<Contato />} />
          <Route path="artigo/:slug" element={<Post />} />
          <Route path="post/:slug" element={<PostPage />} />
          <Route path="oracoes" element={<Oracoes />} />
          
          {/* 📖 ROTA INDEPENDENTE PARA O TEXTO BÍBLICO (JSON) */}
          <Route path="texto-biblico" element={<TextoBiblico />} />
          
          {/* MANTIDO: Rotas de orações/bíblia baseadas em Markdown */}
          <Route path="biblia/:livro/:slug" element={<Post />} />
          
          <Route path="biblioteca" element={<Biblioteca />} />
          <Route path="calendario" element={<CalendarioNovo />} />
          
          {/* 🛡️ ROTA DE ACESSO (LOGIN) */}
          <Route path="login" element={<Login />} />

          {/* 🛡️ PROTEÇÃO DEFINITIVA DO ADMIN (V22.0) */}
          <Route 
            path="admin/publish" 
            element={isAdmin ? <AdminPublish /> : <Navigate to="/login" replace />} 
          />
        </Route>
        
        <Route path="*" element={<PaginaNaoEncontrada mensagem="Página não encontrada." />} />
      </Routes>
    </Suspense>
  );
}