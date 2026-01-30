// src/pages/PostPage.jsx
// Versão v22.0 — Proteção Crítica contra XSS (Snapshot Seguro)
// Exibe posts vindos do Firebase usando templates editoriais

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DOMPurify from "dompurify"; // 🛡️ Importação para sanitização (v22.0)

import { parseFrontmatter, markdownToHtml } from "../utils/markdownProcessor.js";
import { getFirebaseDB } from "../firebase/config";

// Templates
import PostWrapper from "../components/PostWrapper.jsx";
import DevocionalTemplate from "../templates/DevocionalTemplate.jsx";
import PregacaoTemplate from "../templates/PregacaoTemplate.jsx";

import { useLanguage } from "../hooks/useLanguage.js";

export default function PostPage() {
  const { slug } = useParams();
  const { language: idioma } = useLanguage();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function carregar() {
      try {
        const db = await getFirebaseDB();
        const { doc, getDoc } = await import("firebase/firestore");

        const ref = doc(db, "publicacoes", slug);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          setPost(null);
          return;
        }

        const data = snap.data();

        /** * 🛡️ PROCESSAMENTO SEGURO V22.0:
         * O motor universal 'markdownToHtml' já possui sanitização, mas aplicamos
         * uma camada extra aqui para garantir integridade total dos dados do Firebase.
         */
        const rawHtml = data.texto && typeof data.texto === "string"
          ? markdownToHtml(data.texto)
          : "";

        const sanitizedHtml = DOMPurify.sanitize(rawHtml);

        setPost({
          ...data,
          fullContent: sanitizedHtml,
        });
      } catch (err) {
        console.error("Erro ao carregar postagem:", err);
        setPost(null);
      }
    }

    carregar();
  }, [slug]);

  if (!post) {
    return (
      <section className="min-h-screen flex items-center justify-center text-[#EDEDED]">
        <p className="text-lg italic">Postagem não encontrada.</p>
      </section>
    );
  }

  // Lógica de Título Bilíngue
  const tituloExibicao = idioma === 'en' ? (post.titulo_en || post.titulo) : post.titulo;

  // Escolhe o template correto
  let Conteudo;

  switch (post.tipo) {
    case "devocional":
      Conteudo = (
        <DevocionalTemplate
          titulo={tituloExibicao}
          subtitulo={post.subtitulo}
          versiculo={post.versiculo}
          texto={post.fullContent} // Conteúdo já sanitizado acima
          autor={post.autor}
        />
      );
      break;

    case "pregacao":
    case "homilia_informal":
    case "homilia_tecnica":
      /**
       * 🛡️ NOTA TÉCNICA:
       * Para os campos 'introducao' e 'conclusao', caso contenham Markdown,
       * também devem ser passados pelo filtro.
       */
      Conteudo = (
        <PregacaoTemplate
          titulo={tituloExibicao}
          referencia={post.referencia}
          introducao={DOMPurify.sanitize(post.introducao || "")}
          pontos={post.pontos}
          conclusao={DOMPurify.sanitize(post.conclusao || "")}
        />
      );
      break;

    default:
      Conteudo = (
        <div className="max-w-3xl mx-auto px-6 py-12 font-serif leading-relaxed">
          <h1
            className="text-3xl font-bold mb-8 text-center"
            style={{
              color: "#D4AF37",
              textShadow: "0 0 12px rgba(212,175,55,0.55)",
            }}
          >
            {tituloExibicao}
          </h1>

          <article
            className="whitespace-pre-line text-justify"
            // 🛡️ Renderização segura com HTML já sanitizado pelo DOMPurify
            dangerouslySetInnerHTML={{ __html: post.fullContent }}
          />
        </div>
      );
  }

  return (
    <PostWrapper
      tipo={post.tipo}
      titulo={tituloExibicao}
      subtitulo={post.subtitulo}
      versiculo={post.versiculo}
      referencia={post.referencia}
    >
      <div className="w-full flex justify-center">{Conteudo}</div>
    </PostWrapper>
  );
}