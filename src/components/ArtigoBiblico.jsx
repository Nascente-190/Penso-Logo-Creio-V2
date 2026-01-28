

// Versão v28.2 — Fix: Cor padrão do texto + Botão sempre volta para Home                                     

import React from "react";
import { useNavigate } from "react-router-dom";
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
  tipo,        // Recebido para exibição no topo do pergaminho                                                   
  titulo,
  livro,       // 📖 Fato: Livro (ex: Gênesis)                                                                   
  capitulo,    // 📖 Fato: Capítulo (ex: 14)                                                                     
  imagemHero,
  conteudoHtml,
  data,        // ✨ Novo Fato: Data da publicação                                                               
  readTime,    // ✨ Novo Fato: Tempo de leitura                                                                 
  onVoltar,    // ✨ Novo Fato: Função opcional para customizar o botão Voltar
}) {
  const navigate = useNavigate();

  /**                                                                                                            
   * 🛡️ LÓGICA DE FORMATAÇÃO:                                                                                    
   * Converte "mensagem-pastoral" para "Mensagem Pastoral"                                                       
   */
  const tipoFormatado = tipo
    ? tipo
      .split('-')
      .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1))
      .join(' ')
    : null;

  /**                                                                                                            
   * 🛡️ PROCESSAMENTO + SANITIZAÇÃO:                                                                             
   * 1. Remove H1 duplicado vindo do Markdown                                                                    
   * 2. Sanitiza HTML para segurança máxima (XSS)                                                                
   */
  const htmlProcessado = removerH1Duplicado(conteudoHtml);
  const htmlSeguro = htmlProcessado ? DOMPurify.sanitize(htmlProcessado) : "";

  // 📖 Fato: Formata o endereço bíblico (ex: Gênesis 14)                                                        
  const nomeLivro = livro ? livro.charAt(0).toUpperCase() + livro.slice(1) : "";
  const enderecoBiblico = nomeLivro && capitulo ? `${nomeLivro} ${capitulo}` : "";

  // Formata o tipo de conteúdo (ex: "mensagem-pastoral" -> "MENSAGEM PASTORAL")                                 
  const labelTipo = tipo ? tipo.replace(/-/g, " ").toUpperCase() : "";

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
            backgroundColor: "#000",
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
      )
      }

      {/* CABEÇALHO PRINCIPAL DA PÁGINA */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto 1.5rem",
          textAlign: "center",
        }}
      >
        {/* 📖 ENDEREÇO BÍBLICO (Dourado e Itálico conforme homologação) */}
        {enderecoBiblico && (
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.8rem",
            color: "#D4AF37",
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

        {/* ✨ METADADOS PREMIUM (Tipo • Data • Tempo) */}
        <div style={{
          color: "#9CA3AF",
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.95rem",
          marginTop: "0.8rem",
          letterSpacing: "0.5px"
        }}>
          {tipoFormatado && <span>{tipoFormatado}</span>}
          {tipoFormatado && (data || readTime) && <span> • </span>}
          {data && <span>{data}</span>}
          {data && readTime && <span> • </span>}
          {readTime && <span>{readTime}</span>}
        </div>
      </div>

      {/* TEMPLATE DE PERGAMINHO (Fundo Claro) */}
      {/* TEMPLATE DE PERGAMINHO (Fundo Claro) - Homologado com Post.jsx */}
      <article className="homilia-body-wrapper" style={{ maxWidth: "100%", margin: "0 auto" }}>
        <div
          className="homilia-parchment-background"
          style={{
            backgroundImage: "url('/assets/template-read-card-home.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            borderRadius: "0.875rem",
            border: "1px solid rgba(212, 175, 55, 0.18)",
            padding: "3rem",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
          }}
        >
          <style>
            {`                                                                                                     
              /* 🛡️ FIX v28.1: Cor padrão preta para TODO texto dentro do pergaminho */                            
              /* Resolve bug de texto branco quando markdown não tem linha em branco após headings */              
              .artigo-biblico-headings {
                color: #0A0A0A !important;
                width: 100% !important;
                max-width: 100% !important;
              }                                                                                                    
                                                                                                                   
              .artigo-biblico-headings h1 { display: none !important; }                                            
                                                                                                                   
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

          {/* 🏷️ TAG DO TIPO DE CONTEÚDO (Selo editorial no topo do pergaminho) */}
          {labelTipo && (
            <div style={{
              textAlign: "center",
              marginBottom: "2rem",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              fontWeight: "800",
              letterSpacing: "3px",
              color: "#D4AF37",
              borderBottom: "1px solid rgba(212, 175, 55, 0.2)",
              display: "inline-block",
              width: "100%",
              paddingBottom: "0.5rem"
            }}>
              {labelTipo}
            </div>
          )}

          <div
            className="artigo-biblico-headings"
            dangerouslySetInnerHTML={{ __html: htmlSeguro }}
          />
        </div>

        {/* ✨ NAVEGAÇÃO INTELIGENTE - VOLTA PARA A PÁGINA ANTERIOR */}
        <div className="post-navigation-back" style={{ textAlign: "center", marginTop: "3rem", paddingBottom: "2rem" }}>
          <button
            onClick={() => {
              if (onVoltar) {
                onVoltar();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                navigate(-1);
              }
            }}
            className="btn-back-library"
          >
            ← Voltar
          </button>
        </div>
      </article>
    </>
  );
} 