// src/components/ListaResultadosTemas.jsx
import React, { useState, useEffect } from "react";
import { nomeExibicaoLivro } from "@utils/mapearLivros.js";
import { useLanguage } from "../hooks/useLanguage.js";

// Carrega o CSS isolado
import "../styles/temas-da-vida.css";

export default function ListaResultadosTemas({ posts, onSelectPost }) {
    // Configuração
    const ITEMS_PER_PAGE = 9;

    // Estado
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
    const { language: idioma } = useLanguage();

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

    // Mapeamento de Livros para Inglês (Simplificado para visualização)
    const translateBook = (book) => {
        if (!book) return "";
        if (idioma !== 'en') return book;

        // Normalização
        const b = book.toLowerCase();

        const map = {
            'gênesis': 'Genesis', 'êxodo': 'Exodus', 'levítico': 'Leviticus', 'números': 'Numbers', 'deuteronômio': 'Deuteronomy',
            'josué': 'Joshua', 'juízes': 'Judges', 'rute': 'Ruth',
            '1 samuel': '1 Samuel', '2 samuel': '2 Samuel', '1samuel': '1 Samuel', '2samuel': '2 Samuel',
            '1 reis': '1 Kings', '2 reis': '2 Kings', '1reis': '1 Kings', '2reis': '2 Kings',
            '1 crônicas': '1 Chronicles', '2 crônicas': '2 Chronicles', '1cronicas': '1 Chronicles', '2cronicas': '2 Chronicles',
            'esdras': 'Ezra', 'neemias': 'Nehemiah', 'ester': 'Esther',
            'jó': 'Job', 'salmos': 'Psalms', 'provérbios': 'Proverbs', 'eclesiastes': 'Ecclesiastes', 'cantares': 'Song of Solomon',
            'isaías': 'Isaiah', 'jeremias': 'Jeremiah', 'lamentações': 'Lamentations', 'ezequiel': 'Ezekiel', 'daniel': 'Daniel',
            'oseias': 'Hosea', 'joel': 'Joel', 'amós': 'Amos', 'obadias': 'Obadiah', 'jonas': 'Jonah', 'miqueias': 'Micah',
            'naum': 'Nahum', 'habacuque': 'Habakkuk', 'sofonias': 'Zephaniah', 'ageu': 'Haggai', 'zacarias': 'Zechariah', 'malaquias': 'Malachi',
            'mateus': 'Matthew', 'marcos': 'Mark', 'lucas': 'Luke', 'joão': 'John',
            'atos': 'Acts', 'romanos': 'Romans',
            '1 coríntios': '1 Corinthians', '2 coríntios': '2 Corinthians', 'gálatas': 'Galatians', 'efésios': 'Ephesians',
            'filipenses': 'Philippians', 'colossenses': 'Colossians',
            '1 tessalonicenses': '1 Thessalonians', '2 tessalonicenses': '2 Thessalonians',
            '1 timóteo': '1 Timothy', '2 timóteo': '2 Timothy', 'tito': 'Titus', 'filemom': 'Philemon',
            'hebreus': 'Hebrews', 'tiago': 'James',
            '1 pedro': '1 Peter', '2 pedro': '2 Peter', '1 joão': '1 John', '2 joão': '2 John', '3 joão': '3 John',
            'judas': 'Jude', 'apocalipse': 'Revelation'
        };
        return map[b] || book;
    };

    // 📝 DICIONÁRIO UI
    const t = {
        pt: { loadMore: "Ver Mais Resultados", showing: "Mostrando", of: "de", content: "conteúdos" },
        en: { loadMore: "Load More Results", showing: "Showing", of: "of", content: "items" }
    }[idioma];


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
                    let livroNome = nomeExibicaoLivro(post.livro);
                    if (idioma === 'en') {
                        livroNome = translateBook(post.livro);
                    }

                    // Lógica de Título Bilíngue
                    let titulo = post.titulo || `Capítulo ${post.capitulo}`;
                    if (idioma === 'en') {
                        titulo = post.titulo_en || post.titulo || `Chapter ${post.capitulo}`;
                    }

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
                                    <span className="tema-chapter-info">{idioma === 'en' ? 'Ch.' : 'Cap.'} {post.capitulo}</span>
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
                        {t.loadMore}
                    </button>
                </div>
            )}

            {/* Contador Discreto (Opcional, bom pra UX) */}
            <div style={{ textAlign: "center", color: "#4a5568", fontSize: "0.8rem", marginTop: "1rem" }}>
                {t.showing} {Math.min(visibleCount, posts.length)} {t.of} {posts.length} {t.content}
            </div>

        </div>
    );
}
