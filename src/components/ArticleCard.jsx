// src/components/ArticleCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import DOMPurify from "dompurify";
import { useLanguage } from "../hooks/useLanguage.js";

export const ArticleCard = ({ post, delay = 0.1 }) => {
  const { language: idioma } = useLanguage();

  if (!post || typeof post !== "object") return null;

  // Lógica de Tradução de Conteúdo
  let titulo = post.titulo || "(sem título)";
  let categoria = post.categoria || "";
  let conteudoHtml = post.conteudoHtml || post.html || "";

  if (idioma === 'en') {
    if (post.titulo_en) titulo = post.titulo_en;
    if (post.categoria_en) categoria = post.categoria_en;
    if (post.conteudo_en) conteudoHtml = post.conteudo_en; // Suporte a resumo traduzido se existir

    // Tradução básica de categoria se não houver campo específico
    // Tradução básica de categoria se não houver campo específico
    // Tradução básica de categoria se não houver campo específico
    const catMap = {
      'devocional': 'Devotional',
      'oração': 'Prayer',
      'oracao': 'Prayer',
      'estudo': 'Study',
      'mensagem': 'Message',
      'mensagem pastoral': 'Pastoral Message',
      'mensagem-pastoral': 'Pastoral Message',  // Hífen comum
      'pregacao tecnica': 'Technical Preaching',
      'pregação técnica': 'Technical Preaching',
      'estudo tematico': 'Thematic Study',
      'estudo temático': 'Thematic Study'
    };
    const lowerCat = categoria.toLowerCase().trim().replace(/-/g, ' '); // Normaliza hífens para espaços
    if (!post.categoria_en && catMap[lowerCat]) categoria = catMap[lowerCat];
  }

  const slug = post.slug || "";
  const data = post.data || "";
  let readTime = post.readTime || "";

  // Traduzir "min de leitura" - Robustez para variações de case
  if (idioma === 'en' && typeof readTime === 'string') {
    readTime = readTime.replace(/min de leitura/i, 'min read');
  }
  const imagem = post.imagem || post.imageUrl || null;

  /**
   * 🛡️ FATO: Processamento de Excerpt Rico
   * Remove H1 duplicado e trunca o HTML para a vitrine
   */
  const gerarExcerptRico = (html) => {
    if (!html) return "";
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;

    const tagsParaRemover = tempDiv.querySelectorAll('h1');
    tagsParaRemover.forEach(tag => tag.remove());

    const htmlLimpo = tempDiv.innerHTML;
    const truncado = htmlLimpo.length > 400 ? htmlLimpo.substring(0, 400) + "..." : htmlLimpo;

    return DOMPurify.sanitize(truncado);
  };

  const excerptFinal = gerarExcerptRico(conteudoHtml);

  /**
   * ✨ LÓGICA DO FAROLZINHO:
   * Captura as coordenadas do mouse para o efeito de iluminação dinâmica
   */
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <>
      <style>{`
        .article-card {
          width: 100%; max-width: 900px; margin: 0 auto 3rem;
          border-radius: 1rem !important; backdrop-filter: blur(20px);
          background: rgba(0, 0, 0, 0.28); border: 1px solid rgba(212,175,55,0.28);
          animation: slideInUp 0.8s ease-out both; overflow: hidden;
          position: relative; cursor: pointer; transition: all 0.35s ease-out;
        }

        /* ✨ O EFEITO FAROLZINHO (SPOTLIGHT) - ALTA INTENSIDADE E FOCO */
        .article-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(
            350px circle at var(--mouse-x) var(--mouse-y), 
            rgba(212, 175, 55, 0.35), 
            transparent 80%
          );
          z-index: 3;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .article-card:hover::before {
          opacity: 1;
        }

        .article-card:hover { 
          box-shadow: 0 0 40px rgba(212,175,55,0.3); 
          transform: translateY(-5px); 
          border-color: rgba(212,175,55,0.8);
        }
        
        /* 🖼️ Fato: Imagem inteira (contain) preservada */
        .article-card img { 
          width: 100%; 
          display: block; 
          object-fit: contain !important; 
          background: #000;
          position: relative;
          z-index: 2;
        }
        
        .image-top { max-height: 400px; }
        .article-content { padding: 2rem; position: relative; z-index: 4; }
        
        .article-category {
          font-family: 'Inter', sans-serif; font-size: 0.85rem; font-weight: 800;
          color: #D4AF37; letter-spacing: 0.2rem; margin-bottom: 0.8rem;
          display: block; text-transform: uppercase;
        }

        .article-title {
          font-family: 'Playfair Display', serif; font-size: 2rem;
          color: #fff; margin-bottom: 0.8rem; line-height: 1.2;
        }

        .article-meta { display: flex; gap: 1rem; font-size: 0.85rem; color: #aaa; margin-bottom: 1.2rem; }
        
        .article-excerpt-rico h2, .article-excerpt-rico h3 {
          font-family: 'Playfair Display', serif; color: #D4AF37;
          font-size: 1.15rem; margin: 0.8rem 0 0.4rem; font-weight: 600;
        }
        
        /* ✍️ Fato: Fonte refinada */
        .article-excerpt-rico p { 
          font-size: 0.95rem; 
          line-height: 1.6; 
          color: #d1d1d1; 
          text-align: justify; 
        }

        .article-footer {
          margin-top: 1.5rem; display: flex; justify-content: space-between;
          align-items: center; border-top: 1px solid rgba(212,175,55,0.2); padding-top: 1rem;
        }

        .article-button {
          font-size: 0.8rem; padding: 0.5rem 1.2rem; border-radius: 0.4rem;
          background: transparent; color: #D4AF37; border: 1px solid rgba(212,175,55,0.5);
          transition: all 0.3s ease;
        }

        .article-button:hover {
          background: #D4AF37;
          color: #000;
        }
      `}</style>

      <article
        className="article-card"
        style={{ animationDelay: `${delay}s` }}
        onMouseMove={handleMouseMove}
      >
        {imagem && <img src={imagem} alt={titulo} className="image-top" loading="lazy" />}

        <div className="article-content">
          {categoria && <span className="article-category">{categoria}</span>}
          <h2 className="article-title">{titulo}</h2>

          <div className="article-meta">
            <span>{data}</span>
          </div>

          <div className="article-excerpt-rico" dangerouslySetInnerHTML={{ __html: excerptFinal }} />

          <div className="article-footer">
            <Link
              to={`/artigo/${slug}`}
              state={{ from: window.location.pathname }}
              className="article-button"
              style={{ textDecoration: "none" }}
            >
              {idioma === 'pt' ? 'Ler Mais' : 'Read More'}
            </Link>
            <span style={{ fontSize: "0.8rem", color: "#D4AF37", fontWeight: "600" }}>{readTime}</span>
          </div>
        </div>
      </article>
    </>
  );
};