// src/pages/Post.jsx
// Página que exibe posts da HOME e posts vindos do Firebase
// Versão v23.7 — Snapshot de Experiência do Utilizador (UX) + Segurança Máxima

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // 🛡️ Adicionado useNavigate para o fluxo de retorno
import DOMPurify from "dompurify"; // 🛡️ Importação essencial para sanitização
import "../styles/post-page.css";

import { parseFrontmatter, markdownToHtml } from "../utils/markdownProcessor.js";
import { getFirebaseDB } from "../firebase/config";

// 🛡️ Importação do novo componente de carregamento refinado
import Loading from "../components/Loading";

// Loader-local LAZY
async function carregarLoaderLocal() {
  const { loadSinglePost } = await import("../utils/loadSinglePost.js");
  return loadSinglePost;
}

export default function Post() {
  const { slug } = useParams();
  const navigate = useNavigate(); // 🛡️ Gancho para o botão voltar

  const [post, setPost] = useState(null);
  const [estado, setEstado] = useState("carregando"); // "carregando" | "ok" | "nao-encontrado"

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      setEstado("carregando");
      setPost(null);

      // 1) Tentar conteúdo local (Markdown com front-matter)
      try {
        const loadSinglePost = await carregarLoaderLocal();
        const local = await loadSinglePost(slug);

        if (!ativo) return;

        if (local) {
          // O conteúdo local já passa pelo markdownToHtml (que agora é seguro)
          setPost({
            ...local,
            fullContent: local.fullContent,
          });
          setEstado("ok");
          return;
        }
      } catch (err) {
        console.error("Erro ao carregar post local:", err);
      }

      // 2) Tentar Firebase
      try {
        const db = await getFirebaseDB();
        const { doc, getDoc } = await import("firebase/firestore");

        const ref = doc(db, "publicacoes", slug);
        const snap = await getDoc(ref);

        if (!ativo) return;

        if (snap.exists()) {
          const data = snap.data();

          /**
           * 🛡️ PROTEÇÃO V22.0:
           * O conteúdo vindo do Firestore passa pelo processador que agora
           * possui sanitização interna.
           */
          const fullHtml =
            data.texto && typeof data.texto === "string"
              ? markdownToHtml(data.texto)
              : "";

          setPost({
            ...data,
            titulo: data.titulo || "(sem título)",
            fullContent: fullHtml,
            imageUrl: data.imageUrl || null,
          });

          setEstado("ok");
          return;
        }
      } catch (err) {
        console.error("Erro Firebase:", err);
      }

      if (ativo) {
        setEstado("nao-encontrado");
        setPost(null);
      }
    }

    carregar();
    return () => {
      ativo = false;
    };
  }, [slug]);

  // 🛡️ MUDANÇA: Agora utiliza o seu componente Loading de luxo
  if (estado === "carregando") {
    return <Loading />;
  }

  if (estado === "nao-encontrado") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-400 text-xl italic" style={{ backgroundColor: "#010b0a" }}>
        Postagem não encontrada.
      </div>
    );
  }

  // estado === "ok"
  const imagemHero = post.imageUrl || post.imagem || null;
  
  /**
   * 🛡️ SANITIZAÇÃO FINAL (Defense-in-Depth):
   * Mesmo que o processador falhe, aplicamos uma limpeza final antes do 
   * dangerouslySetInnerHTML para garantir 0% de chance de execução de scripts.
   */
  const conteudoFinal = post.fullContent 
    ? DOMPurify.sanitize(post.fullContent) 
    : "";

  return (
    <main
      className="post-page-main"
      style={{
        minHeight: "100vh",
        backgroundColor: "rgba(15, 39, 34, 0.77)",
        color: "#EDEDED",
      }}
    >
      {/* === HERO + TÍTULO === */}
      <section
        style={{
          width: "100%",
          backgroundColor: "#000",
          paddingTop: "2rem",
          paddingBottom: "2rem",
        }}
      >
        {imagemHero && (
          <div
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src={imagemHero}
              alt={post.titulo}
              style={{
                maxWidth: "100%",
                maxHeight: "80vh",
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
        )}

        <div
          style={{
            maxWidth: "1180px",
            margin: "1.5rem auto 0",
            padding: "0 1rem 1.5rem",
            textAlign: "center",
          }}
        >
          <p
            style={{
              color: "#D4AF37",
              fontSize: "1.0rem",
              opacity: 0.85,
              marginBottom: "0.3rem",
              letterSpacing: "0.6px",
            }}
          >
            Artigo • {post.tipo || "conteúdo"}
          </p>

          <h1
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "2.50rem",
              fontWeight: 300,
              color: "#F5E3A1",
            }}
          >
            {post.titulo}
          </h1>
        </div>
      </section>

      {/* === CORPO DO POST === */}
      <article
        style={{
          width: "100%",
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "2.5rem 2rem 4.5rem",
        }}
      >
        <div
          style={{
            backgroundImage: "url('/assets/template-read-card-home.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            border: "1px solid rgba(212, 175, 55, 0.18)",
            borderRadius: "0.875rem",
            padding: "clamp(2rem, 5vw, 3rem)",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(49, 47, 47, 0)",
              padding: "1rem",
              borderRadius: "0.5rem",
            }}
          >
            <style>
              {`
                /* 🛡️ TRAVA DE REDUNDÂNCIA: Oculta qualquer título H1 vindo de dentro do Markdown */
                .post-content h1 {
                   display: none !important;
                }

                .post-headings h2,
                .post-headings h3 {
                  color: #0A0A0A !important;
                  font-family: Georgia, 'Times New Roman', serif !important;
                  font-weight: 700 !important;
                  letter-spacing: 0.2px;
                  margin-top: 1.35rem;
                  margin-bottom: 0.55rem;
                  text-shadow: 0 0 1px rgba(255, 255, 255, 0);
                }

                .post-headings h2 {
                  font-size: 1.38rem;
                }

                .post-headings h3 {
                  font-size: 1.22rem;
                }
              `}
            </style>

            <div
              className="post-content post-headings"
              style={{
                color: "#0a0a0aff",
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontWeight: 300,
                fontSize: "0.98rem",
                lineHeight: 1.6,
                letterSpacing: "0.03px",
                wordSpacing: "0.5px",
                textShadow: "0 0 1px rgba(255, 255, 255, 0)",
                textAlign: "justify",
              }}
              dangerouslySetInnerHTML={{ __html: conteudoFinal }}
            />
          </div>
        </div>

        {/* 🛡️ Botão Voltar centralizado para fechar a experiência de leitura */}
        <div style={{ textAlign: "center", marginTop: "40px" }}>
           <button 
             onClick={() => navigate(-1)}
             style={{
               background: "none",
               border: "1px solid #D4AF37",
               color: "#D4AF37",
               padding: "10px 40px",
               cursor: "pointer",
               borderRadius: "4px",
               fontFamily: "Georgia, serif"
             }}
           >
             ← Voltar
           </button>
        </div>
      </article>
    </main>
  );
}