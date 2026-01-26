// src/pages/Post.jsx
// Versão v32.5 — Fix: Botão sempre volta para Home

import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import DOMPurify from "dompurify";
import "../styles/post-page.css";

import { markdownToHtml } from "../utils/markdownProcessor.js";
import { getFirebaseDB } from "../firebase/config";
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
        const db = await getFirebaseDB();
        const { doc, getDoc } = await import("firebase/firestore");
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