
// Versão v28.3 — Fix: Tradução Integral (Livros, Tipos e Metadados)

import React from "react";
import { useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";
import { useLanguage } from "../hooks/useLanguage.js";
import { translateBook } from "../utils/translateBook.js";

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
  const { language: idioma } = useLanguage();

  /**
   * 🛡️ LÓGICA DE FORMATAÇÃO E TRADUÇÃO:
   * 1. Livro (via helper centralizado)
   * 2. Tipo (Mapping manual)
   * 3. Tempo de Leitura (Replace simples)
   */

  // 1. Tradução do Livro
  const livroDisplay = translateBook(livro, idioma);
  const enderecoBiblico = livroDisplay && capitulo ? `${livroDisplay} ${capitulo}` : "";

  // 2. Mapa de Tipos
  const tiposMap = {
    'devocional': 'Daily Devotional',
    'mensagem-pastoral': 'Pastoral Message',
    'oracao': 'Prayer',
    'estudo-tematico': 'Thematic Study',
    'terminologias-chave': 'Key Terminologies',
    'temas-controversos': 'Controversial Themes',
    'pregacao-tecnica': 'Technical Preaching'
  };

  const formatarTipo = (t) => {
    if (!t) return null;
    if (idioma === 'en') {
      const key = t.toLowerCase();
      return tiposMap[key] || t.replace(/-/g, " ").toUpperCase();
    }
    // PT: Formatação padrão (Capitalize)
    return t.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
  };

  const tipoFormatado = formatarTipo(tipo);

  // Label do topo (uppercase)
  const labelTipo = tipoFormatado ? tipoFormatado.toUpperCase() : "";

  // 3. Tradução de Metadados (Data e Tempo)
  let readTimeDisplay = readTime;
  if (idioma === 'en' && readTime) {
    readTimeDisplay = readTime.replace('min de leitura', 'min read').replace('min leitura', 'min read');
  }

  /**                                                                                                            
   * 🛡️ PROCESSAMENTO + SANITIZAÇÃO:                                                                             
   * 1. Remove H1 duplicado vindo do Markdown                                                                    
   * 2. Sanitiza HTML para segurança máxima (XSS)                                                                
   */
  const htmlProcessado = removerH1Duplicado(conteudoHtml);
  const htmlSeguro = htmlProcessado ? DOMPurify.sanitize(htmlProcessado) : "";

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
          {tipoFormatado && (data || readTimeDisplay) && <span> • </span>}
          {data && <span>{data}</span>}
          {data && readTimeDisplay && <span> • </span>}
          {readTimeDisplay && <span>{readTimeDisplay}</span>}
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