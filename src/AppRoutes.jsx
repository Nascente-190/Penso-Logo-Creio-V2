// src/AppRoutes.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";

// TRAVA DE SEGURANÇA: Mude para 'true' apenas localmente para publicar
const IS_ADMIN_AUTHORIZED = false; 

// Imports das páginas (Lazy Loading para performance)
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
const CalendarioNovo = lazy(() => import("./pages/CalendarioNovo.jsx"));
const AdminPublish = lazy(() => import("./pages/AdminPublish.jsx"));
const Devocional = lazy(() => import("./pages/HomeView/Devocional.jsx"));
const MensagemPastoral = lazy(() => import("./pages/HomeView/MensagemPastoral.jsx"));
const Oracao = lazy(() => import("./pages/HomeView/Oracao.jsx"));
const PaginaNaoEncontrada = lazy(() => import("./pages/PaginaNaoEncontrada.jsx"));

function PageFallback() {
  return (
    <div style={{
      minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center",
      backgroundColor: "#010b0a", color: "#D4AF37", fontFamily: "'Playfair Display', serif",
      fontSize: "1.3rem", textAlign: "center", padding: "0 1.5rem"
    }}>
      Carregando conteúdos...
    </div>
  );
}

export default function AppRoutes() {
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
          <Route path="biblia/:livro/:slug" element={<Post />} />
          <Route path="biblioteca" element={<Biblioteca />} />
          <Route path="calendario" element={<CalendarioNovo />} />

          {/* PROTEÇÃO DA ROTA ADMIN */}
          {IS_ADMIN_AUTHORIZED ? (
            <Route path="admin/publish" element={<AdminPublish />} />
          ) : (
            <Route path="admin/publish" element={<Navigate to="/" replace />} />
          )}

          <Route path="devocional" element={<Devocional />} />
          <Route path="mensagem-pastoral" element={<MensagemPastoral />} />
          <Route path="oracao" element={<Oracao />} />
        </Route>
        <Route path="*" element={<PaginaNaoEncontrada mensagem="Página não encontrada." />} />
      </Routes>
    </Suspense>
  );
}