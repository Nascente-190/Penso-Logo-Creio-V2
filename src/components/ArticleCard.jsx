// src/components/ArticleCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import DOMPurify from "dompurify";

export const ArticleCard = ({ post, delay = 0.1 }) => {
  if (!post || typeof post !== "object") return null;

  const titulo = post.titulo || "(sem título)";
  const categoria = post.categoria || ""; 
  const slug = post.slug || "";
  const data = post.data || "";
  const readTime = post.readTime || "";
  const imagem = post.imagem || post.imageUrl || null;
  const conteudoHtml = post.conteudoHtml || post.html || "";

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
        .article-category {
          font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: 800;
          color: #D4AF37; letter-spacing: 0.2rem; margin-bottom: 0.8rem;
          display: block; text-transform: uppercase;
        }
        .article-card:hover { box-shadow: 0 0 22px rgba(212,175,55,0.35); transform: translateY(-3px); }
        
        /* 🖼️ Fato: Imagem inteira (contain) com fundo preto para preencher espaços */
        .article-card img { 
          width: 100%; 
          display: block; 
          object-fit: contain !important; 
          background: #000;
        }
        
        .image-top { max-height: 400px; }
        .article-content { padding: 2rem; }
        .article-title {
          font-family: 'Playfair Display', serif; font-size: 2rem;
          color: #fff; margin-bottom: 0.8rem; line-height: 1.2;
        }
        .article-meta { display: flex; gap: 1rem; font-size: 0.85rem; color: #aaa; margin-bottom: 1.2rem; }
        
        .article-excerpt-rico h2, .article-excerpt-rico h3 {
          font-family: 'Playfair Display', serif; color: #D4AF37;
          font-size: 1.15rem; margin: 0.8rem 0 0.4rem; font-weight: 600;
        }
        
        /* ✍️ Fato: Fonte diminuída para elegância */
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
      `}</style>

      <article className="article-card" style={{ animationDelay: `${delay}s` }} onMouseMove={handleMouseMove}>
        {imagem && <img src={imagem} alt={titulo} className="image-top" loading="lazy" />}

        <div className="article-content">
          {categoria && <span className="article-category">{categoria}</span>}
          <h2 className="article-title">{titulo}</h2>

          <div className="article-meta">
            <span>{data}</span>
          </div>

          <div className="article-excerpt-rico" dangerouslySetInnerHTML={{ __html: excerptFinal }} />

          <div className="article-footer">
            <Link to={`/artigo/${slug}`} className="article-button" style={{ textDecoration: "none" }}>Ler Mais</Link>
            <span style={{ fontSize: "0.8rem", color: "#D4AF37", fontWeight: "600" }}>{readTime}</span>
          </div>
        </div>
      </article>
    </>
  );
};