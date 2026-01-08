// src/components/ArtigoBiblico.jsx
// Versão v22.3 — Snapshot Seguro + H1 removido + Playfair Display + Endereço Bíblico Único

import React from "react";
import DOMPurify from "dompurify";

/**
 * 🛡️ FATO: Remove H1 duplicado do HTML processado (redundância do markdown)
 */
const removerH1Duplicado = (html) => {
  if (!html) return html;
  const regex = /<h1[^>]*>.*?<\/h1>/i;
  return html.replace(regex, '');
};

export default function ArtigoBiblico({
  tipo, // Fato: Recebido mas ignorado na renderização para evitar repetição do tipo
  titulo,
  livro,       // 📖 Fato: Novo dado - Livro (ex: Gênesis)
  capitulo,    // 📖 Fato: Novo dado - Capítulo (ex: 14)
  imagemHero,
  conteudoHtml,
}) {
  /**
   * 🛡️ PROCESSAMENTO + SANITIZAÇÃO:
   * 1. Remove H1 duplicado vindo do Markdown para evitar repetição no pergaminho
   * 2. Sanitiza HTML para segurança máxima
   */
  const htmlProcessado = removerH1Duplicado(conteudoHtml);
  const htmlSeguro = htmlProcessado ? DOMPurify.sanitize(htmlProcessado) : "";

  // 📖 Fato: Formata o endereço bíblico apenas se ambos os dados existirem
  const nomeLivro = livro ? livro.charAt(0).toUpperCase() + livro.slice(1) : "";
  const enderecoBiblico = nomeLivro && capitulo ? `${nomeLivro} ${capitulo}` : "";

  return (
    <>
      {/* 🖼️ HERO - Fato: Imagem inteira preservada (object-fit: contain) */}
      {imagemHero && (
        <div
          style={{
            width: "100%",
            marginBottom: "1.5rem",
            display: "flex",
            justifyContent: "center",
            backgroundColor: "#000", /* Fundo preto para as bordas da imagem inteira */
            borderRadius: "0.5rem",
            overflow: "hidden"
          }}
        >
          <img
            src={imagemHero}
            alt={titulo}
            style={{
              maxWidth: "100%",
              maxHeight: "380px",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>
      )}

      {/* CABEÇALHO PRINCIPAL DA PÁGINA */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto 1.5rem",
          textAlign: "center",
        }}
      >
        {/* 📖 ENDEREÇO BÍBLICO (Inclusão Homologada) */}
        {enderecoBiblico && (
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.8rem",
            color: "#D4AF37", /* Dourado da Vitrine */
            fontWeight: "700",
            fontStyle: "italic",
            marginBottom: "0.5rem"
          }}>
            {enderecoBiblico}
          </h2>
        )}

        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2.5rem",
            fontWeight: 600,
            color: "#F5E3A1",
            lineHeight: 1.2
          }}
        >
          {titulo}
        </h1>
      </div>

      {/* TEMPLATE DE PERGAMINHO (Fundo Claro) */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          backgroundImage: "url('/assets/template-read-card-home.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          borderRadius: "0.875rem",
          border: "1px solid rgba(212, 175, 55, 0.18)",
          padding: "clamp(2rem, 8vw, 3rem)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
        }}
      >
        <style>
          {`
            /* 🛡️ FATO: Oculta H1 interno do Markdown (redundância) */
            .artigo-biblico-headings h1 {
              display: none !important;
            }

            /* ✅ H2/H3 DOURADOS - A "Beleza" Restaurada */
            .artigo-biblico-headings h2,
            .artigo-biblico-headings h3 {
              color: #D4AF37 !important;
              font-family: 'Playfair Display', serif !important;
              font-weight: 700 !important;
              font-style: italic !important;
              letter-spacing: 0.2px;
              margin-top: 1.8rem;
              margin-bottom: 0.8rem;
              border-bottom: 1px solid rgba(212, 175, 55, 0.15);
              padding-bottom: 0.3rem;
            }

            .artigo-biblico-headings h2 { font-size: 1.6rem !important; }
            .artigo-biblico-headings h3 { font-size: 1.3rem !important; }

            /* ✅ TEXTO DO CORPO - Fato: Fonte reduzida para 1rem */
            .artigo-biblico-headings p {
              color: #0A0A0A !important; 
              font-family: 'Inter', sans-serif;
              font-size: 1.00rem !important;
              line-height: 1.7;
              text-align: justify !important;
              margin-bottom: 1.5rem !important;
            }

            .artigo-biblico-headings blockquote {
              border-left: 4px solid #D4AF37;
              padding-left: 1.5rem;
              font-style: italic;
              color: #444;
              margin: 2rem 0;
            }
          `}
        </style>

        <div
          className="artigo-biblico-headings"
          dangerouslySetInnerHTML={{ __html: htmlSeguro }}
        />
      </div>
    </>
  );
}