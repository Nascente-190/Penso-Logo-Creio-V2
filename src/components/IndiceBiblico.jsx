// src/components/IndiceBiblico.jsx
import React, { useState } from "react";
import livrosSBB from "../data/livrosSBB.js";
import { useLanguage } from "../hooks/useLanguage.js";
import "../styles/indice-biblico.css";

export default function IndiceBiblico({ onSelecionarCapitulo }) {
  const { language: idioma } = useLanguage();
  const [livroSelecionado, setLivroSelecionado] = useState(null);

  const t = {
    pt: { at: "Antigo Testamento", nt: "Novo Testamento" },
    en: { at: "Old Testament", nt: "New Testament" }
  }[idioma];

  // Helper de tradução
  const translateBook = (nome) => {
    if (idioma === 'pt') return nome;

    // Normalização básica para evitar erros de case/acento se a entrada variar
    const n = nome.toLowerCase();

    const map = {
      'gênesis': 'Genesis', 'genesis': 'Genesis',
      'êxodo': 'Exodus', 'exodo': 'Exodus',
      'levítico': 'Leviticus', 'levitico': 'Leviticus',
      'números': 'Numbers', 'numeros': 'Numbers',
      'deuteronômio': 'Deuteronomy', 'deuteronomio': 'Deuteronomy',
      'josué': 'Joshua', 'josue': 'Joshua',
      'juízes': 'Judges', 'juizes': 'Judges',
      'rute': 'Ruth',
      '1 samuel': '1 Samuel', '2 samuel': '2 Samuel',
      '1 reis': '1 Kings', '2 reis': '2 Kings',
      '1 crônicas': '1 Chronicles', '1 cronicas': '1 Chronicles',
      '2 crônicas': '2 Chronicles', '2 cronicas': '2 Chronicles',
      'esdras': 'Ezra', 'neemias': 'Nehemiah', 'ester': 'Esther',
      'jó': 'Job', 'jo': 'Job',
      'salmos': 'Psalms', 'salmo': 'Psalms', // pluralize standard
      'provérbios': 'Proverbs', 'proverbios': 'Proverbs',
      'eclesiastes': 'Ecclesiastes',
      'cantares': 'Song of Solomon', 'cânticos': 'Song of Solomon',
      'isaías': 'Isaiah', 'isaias': 'Isaiah',
      'jeremias': 'Jeremiah', 'lamentações': 'Lamentations', 'lamentacoes': 'Lamentations', 'lamentações de jeremias': 'Lamentations',
      'ezequiel': 'Ezekiel', 'daniel': 'Daniel',
      'oseias': 'Hosea', 'oséias': 'Hosea',
      'joel': 'Joel', 'amós': 'Amos', 'amos': 'Amos',
      'obadias': 'Obadiah', 'jonas': 'Jonah', 'miqueias': 'Micah', 'miquéias': 'Micah',
      'naum': 'Nahum', 'habacuque': 'Habakkuk',
      'sofonias': 'Zephaniah', 'ageu': 'Haggai',
      'zacarias': 'Zechariah', 'malaquias': 'Malachi',
      'mateus': 'Matthew', 'marcos': 'Mark', 'lucas': 'Luke', 'joão': 'John', 'joao': 'John',
      'atos': 'Acts', 'atos dos apóstolos': 'Acts',
      'romanos': 'Romans',
      '1 coríntios': '1 Corinthians', '1 corintios': '1 Corinthians',
      '2 coríntios': '2 Corinthians', '2 corintios': '2 Corinthians',
      'gálatas': 'Galatians', 'galatas': 'Galatians',
      'efésios': 'Ephesians', 'efesios': 'Ephesians',
      'filipenses': 'Philippians', 'colossenses': 'Colossians',
      '1 tessalonicenses': '1 Thessalonians',
      '2 tessalonicenses': '2 Thessalonians',
      '1 timóteo': '1 Timothy', '1 timoteo': '1 Timothy',
      '2 timóteo': '2 Timothy', '2 timoteo': '2 Timothy',
      'tito': 'Titus', 'filemom': 'Philemon', 'hebreus': 'Hebrews',
      'tiago': 'James',
      '1 pedro': '1 Peter', '2 pedro': '2 Peter',
      '1 joão': '1 John', '1 joao': '1 John',
      '2 joão': '2 John', '2 joao': '2 John',
      '3 joão': '3 John', '3 joao': '3 John',
      'judas': 'Jude',
      'apocalipse': 'Revelation'
    };
    return map[n] || nome;
  };

  const translateGroup = (grupo) => {
    if (idioma === 'pt') return grupo;
    const map = {
      'Pentateuco': 'Pentateuch',
      'Históricos': 'Historical',
      'Poéticos': 'Poetic',
      'Profetas Maiores': 'Major Prophets',
      'Profetas Menores': 'Minor Prophets',
      'Evangelhos': 'Gospels',
      'Histórico': 'Historical', // Atos
      'Cartas de Paulo': 'Pauline Epistles', // Normalizing
      'Cartas Gerais': 'General Epistles',
      'Revelação': 'Revelation'
    };
    return map[grupo] || grupo;
  };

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
              {testamento === "AT" ? t.at : t.nt}
            </h2>

            <div className="grupos-linha">
              {Object.entries(gruposPorTestamento[testamento]).map(([grupo, livros]) => (
                <div key={grupo} className="grupo-inline">
                  <span className="grupo-label">{translateGroup(grupo)}:</span>

                  <div className="livros-linha">
                    {livros.map((livro) => {
                      const isAtivo = livroSelecionado === livro.id;
                      return (
                        <React.Fragment key={livro.id}>
                          <button
                            className={`livro-pill ${isAtivo ? "ativo" : ""}`}
                            onClick={() => handleLivroClick(livro.id)}
                          >
                            {translateBook(livro.nome)}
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
