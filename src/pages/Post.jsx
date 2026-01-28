// src/pages/Post.jsx
// Versão v32.5 — Fix: Botão sempre volta para Home

import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import DOMPurify from "dompurify";
import "../styles/post-page.css";

import { markdownToHtml } from "../utils/markdownProcessor.js";
import Loading from "../components/Loading";

// Loader-local LAZY para performance
async function carregarLoaderLocal() {
  const { loadSinglePost } = await import("../utils/loadSinglePost.js");
  return loadSinglePost;
}

export default function Post() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const handleVoltar = () => {
    // Se veio de alguma página específica (Homilia, Estudos), volta para ela.
    // Se não (acesso direto), vai para a Home.
    if (location.state && location.state.from) {
      navigate(location.state.from);
    } else {
      navigate("/");
    }
  };

  const [post, setPost] = useState(null);
  const [estado, setEstado] = useState("carregando");

  // Garante que a página inicie no topo
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      setEstado("carregando");
      setPost(null);

      // 1) CONTEÚDO LOCAL (MD Files)
      try {
        const loadSinglePost = await carregarLoaderLocal();
        const local = await loadSinglePost(slug);
        if (ativo && local) {
          setPost(local);
          setEstado("ok");
          return;
        }
      } catch (err) {
        console.error("Erro ao carregar post local:", err);
      }

      // 2) CONTEÚDO FIREBASE (Backup/Nuvem)
      try {
        // 🛡️ FATO: Importação DINÂMICA para evitar crash se o bloqueador de anúncios vetar o script do Firebase no iníco
        const { getFirebaseDB } = await import("../firebase/config");
        const { doc, getDoc } = await import("firebase/firestore");

        const db = await getFirebaseDB();
        const ref = doc(db, "publicacoes", slug);
        const snap = await getDoc(ref);

        if (ativo && snap.exists()) {
          const data = snap.data();
          const fullHtml = data.texto ? markdownToHtml(data.texto) : "";
          setPost({
            ...data,
            titulo: data.titulo || "(sem título)",
            fullContent: fullHtml,
          });
          setEstado("ok");
          return;
        }
      } catch (err) {
        console.error("Erro Firebase:", err);
        // Detecção de bloqueio (Edge/Safari/AdBlock)
        const msg = String(err.message || "").toLowerCase();
        // Se falhar no import dinâmico ou na conexão
        if (msg.includes("transport errored") || msg.includes("offline") || msg.includes("unavailable") || msg.includes("failed to fetch") || msg.includes("module")) {
          if (ativo) setEstado("bloqueado-rede");
          return;
        }
      }

      if (ativo) setEstado("nao-encontrado");
    }

    carregar();
    return () => { ativo = false; };
  }, [slug]);

  // 🛡️ FATO: Remove H1 redundante do corpo para não repetir o título da página
  const removerH1Duplicado = (html) => {
    if (!html) return html;
    const regex = /<h1[^>]*>.*?<\/h1>/i;
    return html.replace(regex, '');
  };

  if (estado === "carregando") return <Loading />;

  // Tratamento de Erros Específicos
  if (estado === "bloqueado-rede") {
    return (
      <div className="no-post" style={{ textAlign: 'center', padding: '2rem' }}>
        <h2 style={{ color: '#D4AF37', marginBottom: '1rem' }}>Conexão Bloqueada</h2>
        <p>O navegador impediu a conexão com nosso banco de dados.</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Sugestão: Desative o bloqueador de rastreamento ou use o Chrome.</p>
        <br />
        <button onClick={() => window.location.reload()} className="btn-back-library">
          Tentar Novamente
        </button>
      </div>
    );
  }

  if (estado === "nao-encontrado") return <div className="no-post">Postagem não encontrada.</div>;

  // ✨ FATO: Formatação do Tipo de Conteúdo (Kebab-case para Title Case)
  const tipoFormatado = post.tipo
    ? post.tipo
      .split('-')
      .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1))
      .join(' ')
    : null;

  const imagemHero = post.imageUrl || post.imagem || null;
  // Fallback entre fullContent (Firebase) e html (Local)
  const conteudoCru = post.fullContent || post.html || "";
  const conteudoProcessado = removerH1Duplicado(conteudoCru);
  const conteudoFinal = conteudoProcessado ? DOMPurify.sanitize(conteudoProcessado) : "";

  // 📖 FATO: Formatação do Endereço Bíblico (Ex: Genesis 09)
  const nomeLivro = post.livro ? post.livro.charAt(0).toUpperCase() + post.livro.slice(1) : "";
  const enderecoBiblico = nomeLivro && post.capitulo ? `${nomeLivro} ${post.capitulo}` : "";

  return (
    <main className="post-page-main">
      {/* === CABEÇALHO HERO - Imagem Inteira (Contain) === */}
      <section className="post-header-section-bg">
        {imagemHero && (
          <div className="post-hero-container">
            <img src={imagemHero} alt={post.titulo} className="post-hero-image" />
            <div className="post-hero-overlay"></div>
          </div>
        )}

        <div className="post-header-content">
          {/* 📖 ENDEREÇO BÍBLICO (Dourado e Itálico conforme v32.0) */}
          {enderecoBiblico && (
            <h2 className="post-biblical-address">
              {enderecoBiblico}
            </h2>
          )}
          <h1 className="post-title-main">{post.titulo}</h1>

          {/* ✨ METADADOS ATUALIZADOS: Tipo • Data • Tempo */}
          <div className="post-meta-data">
            {tipoFormatado && <>{tipoFormatado} • </>}
            {post.data} • {post.readTime}
          </div>
        </div>
      </section>

      {/* === CORPO (PERGAMINHO) === */}
      <article className="post-body-wrapper">
        <div className="post-parchment-background">
          <div
            className="post-content-prose"
            dangerouslySetInnerHTML={{ __html: conteudoFinal }}
          />
        </div>

        {/* ✨ NAVEGAÇÃO INTELIGENTE - VOLTA PARA A PÁGINA ANTERIOR */}
        <div className="post-navigation-back">
          <button onClick={handleVoltar} className="btn-back-library">
            ← Voltar
          </button>
        </div>
      </article>
    </main>
  );
}