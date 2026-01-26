// src/components/IndiceBiblico.jsx
import React, { useState } from "react";
import livrosSBB from "../data/livrosSBB.js";
import "../styles/indice-biblico.css";

export default function IndiceBiblico({ onSelecionarCapitulo }) {
  const [livroSelecionado, setLivroSelecionado] = useState(null);

  // Estado para controlar o accordion no mobile
  const [mobileExpandido, setMobileExpandido] = useState(false);

  const gruposPorTestamento = livrosSBB.reduce((acc, livro) => {
    if (!acc[livro.testamento]) acc[livro.testamento] = {};
    if (!acc[livro.testamento][livro.grupo]) acc[livro.testamento][livro.grupo] = [];
    acc[livro.testamento][livro.grupo].push(livro);
    return acc;
  }, {});

  const handleLivroClick = (livroId) => {
    setLivroSelecionado((atual) => (atual === livroId ? null : livroId));
  };

  return (
    <div className="indice-container compacto animate-fade-in-up">

      {/* 📱 Mobile Accordion Header - Visível apenas em mobile via CSS */}
      <div className="mobile-accordion-header md:hidden mb-6">
        <button
          onClick={() => setMobileExpandido(!mobileExpandido)}
          className="w-full relative group rounded-xl overflow-hidden shadow-2xl transition-all duration-300 transform active:scale-95 border border-[#D4AF37]/30"
          style={{ minHeight: '160px' }}
        >
          {/* Imagem de Fundo (Capa do Índice) */}
          <img
            src="/assets/indice-biblico-mobile.webp"
            alt="Índice Bíblico - Toque para Abrir"
            className={`w-full h-full object-cover transition-all duration-500 ${mobileExpandido ? 'opacity-30 blur-sm' : 'opacity-100'}`}
          />

          {/* Overlay de Texto e Ícone (Sempre visível mas com ênfase diferente) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 hover:bg-black/20 transition-all p-4">
            {mobileExpandido ? (
              <div className="animate-fade-in text-center">
                <span className="text-4xl mb-2 block">✖️</span>
                <span className="text-[#D4AF37] font-serif font-bold text-lg tracking-widest uppercase bg-black/80 px-4 py-2 rounded-lg border border-[#D4AF37]">
                  Fechar Índice
                </span>
              </div>
            ) : (
              <div className="animate-pulse text-center mt-32"> {/* Margem top para não cobrir o título da imagem se houver */}
                <span className="bg-black/70 text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-[#D4AF37]/50 backdrop-blur-sm">
                  Toque para Selecionar
                </span>
              </div>
            )}
          </div>
        </button>

        {mobileExpandido && (
          <p className="text-center text-sm text-[#D4AF37] mt-3 font-serif italic animate-fade-in-down">
            ↓ Selecione um livro abaixo para começar ↓
          </p>
        )}
      </div>

      {/* Conteúdo Principal - Hidden no mobile se fechado, Always visible no desktop */}
      <div className={`${mobileExpandido ? 'block' : 'hidden md:block'}`}>
        {["AT", "NT"].map((testamento) => (
          <section key={testamento} className="testamento-bloco-inline">
            <h2 className="testamento-titulo-inline">
              {testamento === "AT" ? "Antigo Testamento" : "Novo Testamento"}
            </h2>

            <div className="grupos-linha">
              {Object.entries(gruposPorTestamento[testamento]).map(([grupo, livros]) => (
                <div key={grupo} className="grupo-inline">
                  <span className="grupo-label">{grupo}:</span>

                  <div className="livros-linha">
                    {livros.map((livro) => (
                      <button
                        key={livro.id}
                        className={`livro-pill ${livroSelecionado === livro.id ? "ativo" : ""
                          }`}
                        onClick={() => handleLivroClick(livro.id)}
                      >
                        {livro.nome}
                      </button>
                    ))}
                  </div>

                  {livroSelecionado &&
                    livros.find((l) => l.id === livroSelecionado) && (
                      <div className="capitulos-linha">
                        {[...Array(
                          livros.find((l) => l.id === livroSelecionado).capitulos
                        ).keys()].map((i) => (
                          <button
                            key={i + 1}
                            className="capitulo-pill"
                            onClick={() =>
                              onSelecionarCapitulo(livroSelecionado, i + 1)
                            }
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
