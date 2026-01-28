// src/components/IndiceBiblico.jsx
import React, { useState } from "react";
import livrosSBB from "../data/livrosSBB.js";
import "../styles/indice-biblico.css";

export default function IndiceBiblico({ onSelecionarCapitulo }) {
  const [livroSelecionado, setLivroSelecionado] = useState(null);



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

      {/* Conteúdo Principal - Sempre visível */}
      <div className="block indice-duas-colunas-grid">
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
                    {livros.map((livro) => {
                      const isAtivo = livroSelecionado === livro.id;
                      return (
                        <React.Fragment key={livro.id}>
                          <button
                            className={`livro-pill ${isAtivo ? "ativo" : ""}`}
                            onClick={() => handleLivroClick(livro.id)}
                          >
                            {livro.nome}
                          </button>

                          {/* Renderiza capítulos imediatamente após o livro ativo (Break Row via CSS) */}
                          {isAtivo && (
                            <div className="capitulos-linha">
                              {[...Array(livro.capitulos).keys()].map((i) => (
                                <button
                                  key={i + 1}
                                  className="capitulo-pill"
                                  onClick={() => onSelecionarCapitulo(livro.id, i + 1)}
                                >
                                  {i + 1}
                                </button>
                              ))}
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
