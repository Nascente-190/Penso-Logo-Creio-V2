// src/AppRoutes.jsx
// Versão v23.1 — SNAPSHOT DE EXPERIÊNCIA DO UTILIZADOR (UX)
// Integração de Carregamento Refinado e Proteção de Rotas v22.0

import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { useAuth } from "./firebase/useAuth";

// 🛡️ Importação do novo componente de carregamento refinado
import Loading from "./components/Loading";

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
const TextoBiblico = lazy(() => import("./pages/TextoBiblico.jsx"));
const CalendarioNovo = lazy(() => import("./pages/CalendarioNovo.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const AdminPublish = lazy(() => import("./pages/AdminPublish.jsx"));
const PaginaNaoEncontrada = lazy(() => import("./pages/PaginaNaoEncontrada.jsx"));
const Privacidade = lazy(() => import("./pages/Privacidade.jsx"));
const Credo = lazy(() => import("./pages/Credo.jsx"));

export default function AppRoutes() {
  const { isAdmin, loading: authLoading } = useAuth();

  // 1. Substituição do Fallback durante a verificação do Firebase
  if (authLoading) return <Loading />;

  return (
    // 2. O Suspense agora utiliza o componente Loading para transições de páginas pesadas
    <Suspense fallback={<Loading />}>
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
          <Route path="privacidade" element={<Privacidade />} />
          <Route path="credo" element={<Credo />} />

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