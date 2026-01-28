// src/components/ListaResultadosTemas.jsx
import React, { useState, useEffect } from "react";
import { nomeExibicaoLivro } from "@utils/mapearLivros.js";

// Carrega o CSS isolado
import "../styles/temas-da-vida.css";

export default function ListaResultadosTemas({ posts, onSelectPost }) {
    // Configuração
    const ITEMS_PER_PAGE = 9;

    // Estado
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

    // Resetar paginação quando a lista de posts muda (outra tag)
    useEffect(() => {
        setVisibleCount(ITEMS_PER_PAGE);
    }, [posts]);

    // Handler para "Ver Mais"
    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
    };

    // Handler para Selectionar
    const handleCardClick = (post) => {
        if (onSelectPost) onSelectPost(post);
    };

    // Se não houver posts, retorna null (mensagem de vazio é tratada no pai)
    if (!posts || posts.length === 0) return null;

    // Corte dos posts visíveis
    const visiblePosts = posts.slice(0, visibleCount);
    const hasMore = posts.length > visibleCount;

    return (
        <div className="temas-da-vida-wrapper">

            {/* GRID DE CARDS */}
            <div className="temas-results-grid">
                {visiblePosts.map((post, index) => {
                    // Prepara dados
                    const livroNome = nomeExibicaoLivro(post.livro);
                    const titulo = post.titulo || `Capítulo ${post.capitulo}`;
                    const delayStyle = { animationDelay: `${index * 0.05}s` }; // 50ms stagger

                    return (
                        <div
                            key={`${post.slug}-${index}`}
                            className="tema-card-premium animate-fade-in-up"
                            style={delayStyle}
                            onClick={() => handleCardClick(post)}
                        >
                            <div className="tema-card-header">
                                {/* Badge opcional (se quiser mostrar tipo ou outra info) */}
                                {/* <span className="tema-card-badge">Leitura</span> */}

                                <h3 className="tema-card-title">
                                    {titulo}
                                </h3>
                            </div>

                            <div className="tema-card-footer">
                                <div className="tema-card-info">
                                    <span className="tema-book-name">{livroNome}</span>
                                    <span className="tema-chapter-info">Cap. {post.capitulo}</span>
                                </div>

                                {/* Ícone de Seta (CSS puro) */}
                                <div className="tema-arrow-icon">→</div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* BOTÃO VER MAIS */}
            {hasMore && (
                <div className="temas-load-more-container animate-fade-in-up">
                    <button
                        onClick={handleLoadMore}
                        className="btn-load-more-premium"
                    >
                        Ver Mais Resultados
                    </button>
                </div>
            )}

            {/* Contador Discreto (Opcional, bom pra UX) */}
            <div style={{ textAlign: "center", color: "#4a5568", fontSize: "0.8rem", marginTop: "1rem" }}>
                Mostrando {Math.min(visibleCount, posts.length)} de {posts.length} conteúdos
            </div>

        </div>
    );
}
