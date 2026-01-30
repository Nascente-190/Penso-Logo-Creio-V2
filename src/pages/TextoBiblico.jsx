// src/pages/TextoBiblico.jsx
// Versão v34.0 — Premium Bible Reader with Flipbook Animation & Bilingual Support
import React, { useState, useEffect, useRef } from 'react';
import { bibliaService } from '../utils/bibliaService';
import { useLanguage } from '../hooks/useLanguage';

// Grupos de livros bíblicos organizados por categoria
const gruposBiblicos = {
  'Pentateuco (Torá)': ['Gênesis', 'Êxodo', 'Levítico', 'Números', 'Deuteronômio'],
  'Livros Históricos': ['Josué', 'Juízes', 'Rute', '1 Samuel', '2 Samuel', '1 Reis', '2 Reis', '1 Crônicas', '2 Crônicas', 'Esdras', 'Neemias', 'Ester'],
  'Livros Poéticos e de Sabedoria': ['Jó', 'Salmos', 'Provérbios', 'Eclesiastes', 'Cânticos'],
  'Profetas Maiores': ['Isaías', 'Jeremias', 'Lamentações de Jeremias', 'Ezequiel', 'Daniel'],
  'Profetas Menores': ['Oséias', 'Joel', 'Amós', 'Obadias', 'Jonas', 'Miquéias', 'Naum', 'Habacuque', 'Sofonias', 'Ageu', 'Zacarias', 'Malaquias'],
  'Evangelhos': ['Mateus', 'Marcos', 'Lucas', 'João'],
  'História da Igreja Primitiva': ['Atos'],
  'Epístolas Paulinas': ['Romanos', '1 Coríntios', '2 Coríntios', 'Gálatas', 'Efésios', 'Filipenses', 'Colossenses', '1 Tessalonicenses', '2 Tessalonicenses', '1 Timóteo', '2 Timóteo', 'Tito', 'Filemom'],
  'Epístolas Gerais': ['Hebreus', 'Tiago', '1 Pedro', '2 Pedro', '1 João', '2 João', '3 João', 'Judas'],
  'Livro Profético': ['Apocalipse']
};

// Componente Flipbook interno
const FlipbookEffect = ({ children, isAnimating, direction }) => (
  <div className="flipbook-container">
    <div className={`flipbook-page ${isAnimating ? (direction === 'backward' ? 'page-flip-backward' : 'page-flip-forward') : ''}`}>
      <div className="page page-front">
        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  </div>
);

export default function TextoBiblico() {
  /* STATE & HOOKS */
  const { language: idioma, toggleLanguage } = useLanguage(); // 🌍 Global State
  const [dados, setDados] = useState(null);
  const [livros, setLivros] = useState([]);
  const [selecao, setSelecao] = useState({ livro: 'Gênesis', cap: 1 });
  const [versiculos, setVersiculos] = useState([]);
  const [menuAberto, setMenuAberto] = useState(false);
  const [gruposAbertos, setGruposAbertos] = useState({});
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState('forward'); // 'forward' ou 'backward'
  const menuRef = useRef(null);
  const flipbookContainerRef = useRef(null);

  // 📝 DICIONÁRIO DE TRADUÇÃO
  const t = {
    pt: {
      title: "Bíblia Sagrada",
      footerVer: "Almeida Corrigida Fiel — ACF",
      footerEd: "PENSOLOGOCREIO • EDITION PREMIUM",
      chapter: "Capítulo:",
      secondCol: "Segunda coluna",
      toggleLabel: "English"
    },
    en: {
      title: "Holy Bible",
      footerVer: "King James Version — KJV",
      footerEd: "PENSOLOGOCREIO • PREMIUM EDITION",
      chapter: "Chapter:",
      secondCol: "Second Column",
      toggleLabel: "Português"
    }
  };

  const text = t[idioma];

  // Helper para traduzir grupos bíblicos (Simples mapeamento)
  const translateGroup = (grupo) => {
    if (idioma === 'pt') return grupo;
    const map = {
      'Pentateuco (Torá)': 'Pentateuch (Torah)',
      'Livros Históricos': 'Historical Books',
      'Livros Poéticos e de Sabedoria': 'Poetic and Wisdom Books',
      'Profetas Maiores': 'Major Prophets',
      'Profetas Menores': 'Minor Prophets',
      'Evangelhos': 'Gospels',
      'História da Igreja Primitiva': 'History of the Early Church',
      'Epístolas Paulinas': 'Pauline Epistles',
      'Epístolas Gerais': 'General Epistles',
      'Livro Profético': 'Prophetic Book'
    };
    return map[grupo] || grupo;
  };

  const translateBookName = (book) => {
    if (!book || idioma === 'pt') return book;
    const map = {
      'Gênesis': 'Genesis', 'Êxodo': 'Exodus', 'Levítico': 'Leviticus', 'Números': 'Numbers', 'Deuteronômio': 'Deuteronomy',
      'Josué': 'Joshua', 'Juízes': 'Judges', 'Rute': 'Ruth',
      '1 Samuel': '1 Samuel', '2 Samuel': '2 Samuel', '1 Reis': '1 Kings', '2 Reis': '2 Kings',
      '1 Crônicas': '1 Chronicles', '2 Crônicas': '2 Chronicles',
      'Esdras': 'Ezra', 'Neemias': 'Nehemiah', 'Ester': 'Esther',
      'Jó': 'Job', 'Salmos': 'Psalms', 'Provérbios': 'Proverbs', 'Eclesiastes': 'Ecclesiastes', 'Cânticos': 'Song of Solomon',
      'Isaías': 'Isaiah', 'Jeremias': 'Jeremiah', 'Lamentações de Jeremias': 'Lamentations', 'Ezequiel': 'Ezekiel', 'Daniel': 'Daniel',
      'Oséias': 'Hosea', 'Joel': 'Joel', 'Amós': 'Amos', 'Obadias': 'Obadiah', 'Jonas': 'Jonah', 'Miquéias': 'Micah',
      'Naum': 'Nahum', 'Habacuque': 'Habakkuk', 'Sofonias': 'Zephaniah', 'Ageu': 'Haggai', 'Zacarias': 'Zechariah', 'Malaquias': 'Malachi',
      'Mateus': 'Matthew', 'Marcos': 'Mark', 'Lucas': 'Luke', 'João': 'John',
      'Atos': 'Acts', 'Romanos': 'Romans',
      '1 Coríntios': '1 Corinthians', '2 Coríntios': '2 Corinthians', 'Gálatas': 'Galatians', 'Efésios': 'Ephesians',
      'Filipenses': 'Philippians', 'Colossenses': 'Colossians',
      '1 Tessalonicenses': '1 Thessalonians', '2 Tessalonicenses': '2 Thessalonians',
      '1 Timóteo': '1 Timothy', '2 Timóteo': '2 Timothy', 'Tito': 'Titus', 'Filemom': 'Philemon',
      'Hebreus': 'Hebrews', 'Tiago': 'James',
      '1 Pedro': '1 Peter', '2 Pedro': '2 Peter', '1 João': '1 John', '2 João': '2 John', '3 João': '3 John',
      'Judas': 'Jude', 'Apocalipse': 'Revelation'
    };
    return map[book] || book;
  };

  useEffect(() => {
    bibliaService.carregar().then(d => {
      if (d) {
        setDados(d);
        const lista = bibliaService.listarLivros(d);
        setLivros(lista);
        setVersiculos(bibliaService.obterCapitulo(d, 'Gênesis', 1));
      }
    });

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuAberto(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleTroca = (novoLivro, novoCap, direction = 'forward') => {
    setMenuAberto(false);
    setAnimationDirection(direction);
    setIsAnimating(true);

    setTimeout(() => {
      setSelecao({ livro: novoLivro, cap: novoCap });
      setVersiculos(bibliaService.obterCapitulo(dados, novoLivro, novoCap));

      setTimeout(() => {
        setIsAnimating(false);
      }, 600);

      if (flipbookContainerRef.current) {
        const yOffset = -60;
        const y = flipbookContainerRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 800);
  };

  const irParaProximo = () => {
    if (isAnimating) return;
    const indexLivroAtual = livros.findIndex(l => l.name === selecao.livro);
    if (indexLivroAtual === -1) return;
    const totalCapitulosAtual = livros[indexLivroAtual].totalCapitulos;
    if (selecao.cap < totalCapitulosAtual) {
      handleTroca(selecao.livro, selecao.cap + 1, 'forward');
    } else if (indexLivroAtual < livros.length - 1) {
      handleTroca(livros[indexLivroAtual + 1].name, 1, 'forward');
    }
  };

  const irParaAnterior = () => {
    if (isAnimating) return;
    const indexLivroAtual = livros.findIndex(l => l.name === selecao.livro);
    if (indexLivroAtual === -1) return;
    if (selecao.cap > 1) {
      handleTroca(selecao.livro, selecao.cap - 1, 'backward');
    } else if (indexLivroAtual > 0) {
      const livroAnterior = livros[indexLivroAtual - 1];
      handleTroca(livroAnterior.name, livroAnterior.totalCapitulos, 'backward');
    }
  };

  const toggleGrupo = (grupo) => {
    setGruposAbertos(prev => ({ ...prev, [grupo]: !prev[grupo] }));
  };

  const toggleMenu = () => {
    setMenuAberto(!menuAberto);
    if (!menuAberto) {
      setGruposAbertos({});
    }
  };

  // 💎 ESTILO 3D PREMIUM: Botão do menu e Dropdowns
  const estiloBotaoMenu = {
    background: 'linear-gradient(145deg, #a8e6cf, #6ed3b8)',
    color: '#0a2926',
    border: '1px solid rgba(255, 255, 255, 0.4)',
    padding: '12px 28px',
    borderRadius: '50px',
    fontSize: '0.95rem',
    fontFamily: "'Inter', sans-serif",
    fontWeight: '700',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    cursor: 'pointer',
    outline: 'none',
    boxShadow: `8px 8px 16px rgba(139, 197, 181, 0.3), -8px -8px 16px rgba(197, 255, 243, 0.3), inset 1px 1px 2px rgba(255, 255, 255, 0.8)`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    minWidth: '200px',
    textAlign: 'left',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const estiloDropdownContainer = {
    position: 'absolute',
    top: 'calc(100% + 10px)',
    left: '0',
    background: 'linear-gradient(145deg, rgba(168, 230, 207, 0.98), rgba(110, 211, 184, 0.98))',
    backdropFilter: 'blur(25px) saturate(180%)',
    borderRadius: '2rem',
    border: '1px solid rgba(255, 255, 255, 0.7)',
    boxShadow: `0 40px 80px rgba(10, 41, 38, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.3)`,
    zIndex: 1000,
    minWidth: '300px',
    maxWidth: '90vw',
    maxHeight: '70vh',
    overflowY: 'auto',
    padding: '20px',
    transformOrigin: 'top center',
    animation: menuAberto ? 'dropdownFadeIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none'
  };

  const estiloGrupoAcordeao = {
    marginBottom: '10px',
    borderRadius: '1.5rem',
    overflow: 'hidden',
    background: 'rgba(255, 255, 255, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 4px 12px rgba(10, 41, 38, 0.1)'
  };

  const estiloCabecalhoGrupo = {
    padding: '15px 20px',
    background: 'linear-gradient(145deg, rgba(64, 201, 162, 0.8), rgba(42, 157, 143, 0.8))',
    color: '#0a2926',
    fontFamily: "'Inter', sans-serif",
    fontWeight: '700',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'all 0.3s ease'
  };

  const estiloConteudoGrupo = {
    padding: gruposAbertos['Pentateuco'] ? '15px 20px' : '0',
    maxHeight: gruposAbertos['Pentateuco'] ? '500px' : '0',
    overflow: 'hidden',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  };

  const estiloBotaoLivro = {
    background: 'rgba(255, 255, 255, 0.9)',
    color: '#0a2926',
    border: '1px solid rgba(42, 157, 143, 0.2)',
    padding: '10px 15px',
    borderRadius: '50px',
    fontSize: '0.85rem',
    fontFamily: "'Inter', sans-serif",
    fontWeight: '600',
    cursor: 'pointer',
    outline: 'none',
    boxShadow: '0 2px 6px rgba(10, 41, 38, 0.1)',
    transition: 'all 0.2s ease',
    flex: '1 0 calc(50% - 8px)',
    minWidth: '120px'
  };

  // 💎 ESTILO: Botão de Idioma
  const estiloBotaoIdioma = {
    background: 'rgba(255, 255, 255, 0.2)',
    border: '1px solid rgba(255, 255, 255, 0.4)',
    color: '#0a2926',
    padding: '8px 16px',
    borderRadius: '50px',
    fontSize: '0.85rem',
    fontWeight: '700',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)'
  };

  // Conteúdo do capítulo para o flipbook
  const ConteudoCapitulo = () => {
    const contentRef = useRef(null);
    const columnsRef = useRef(null);
    const [showColumnNav, setShowColumnNav] = useState(false);

    const scrollToSecondColumn = () => {
      if (columnsRef.current) {
        const columnsRect = columnsRef.current.getBoundingClientRect();
        const absoluteTop = columnsRect.top + window.pageYOffset;
        window.scrollTo({
          top: absoluteTop - 80,
          behavior: 'smooth'
        });
      }
    };

    return (
      <div
        ref={contentRef}
        style={{
          lineHeight: '1.65',
          fontSize: '1.125rem',
          fontFamily: "'Cormorant Garamond', serif",
          padding: '40px 0',
          position: 'relative'
        }}
      >
        <h2 style={{
          textAlign: 'center',
          fontFamily: "'Playfair Display', serif",
          textTransform: 'uppercase',
          letterSpacing: '4px',
          color: '#2a9d8f',
          fontSize: '2.2rem',
          marginBottom: '60px',
          fontWeight: '700',
          textShadow: '0 2px 4px rgba(10, 41, 38, 0.15)',
          position: 'relative',
          paddingBottom: '25px'
        }}>
          <span style={{
            position: 'absolute',
            bottom: 0,
            left: '30%',
            right: '30%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #2a9d8f, transparent)',
            borderRadius: '1px'
          }} />
          {translateBookName(selecao.livro)} <span style={{ color: 'inherit', fontWeight: '800' }}>{selecao.cap}</span>
        </h2>

        <div
          ref={columnsRef}
          style={{
            columnCount: window.innerWidth > 1200 ? 2 : 1,
            columnGap: '60px',
            columnFill: 'balance',
            position: 'relative'
          }}
          className="bible-columns"
        >
          {versiculos.map((v, i) => {
            // SAFE ACCESS: Handle both old format (string) and new formatKey (object)
            const textoVersiculo = typeof v === 'string' ? v : (idioma === 'pt' ? v.text : v.text_en || v.text);

            return (
              <p
                key={i}
                style={{
                  marginBottom: '1.25rem',
                  textAlign: 'justify',
                  position: 'relative',
                  breakInside: 'avoid',
                  paddingLeft: i % 10 === 0 ? '22px' : '0',
                  paddingRight: '10px',
                  hyphens: 'auto',
                  fontSize: '1.125rem',
                  lineHeight: '1.65'
                }}
              >
                {i % 10 === 0 && (
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: '5px',
                    bottom: '5px',
                    width: '3px',
                    background: 'linear-gradient(to bottom, transparent, #40c9a2, #2a9d8f, transparent)',
                    borderRadius: '1.5px',
                    opacity: 0.7
                  }} />
                )}
                <span style={{
                  color: '#2a9d8f',
                  fontWeight: '800',
                  fontSize: '0.85rem',
                  marginRight: '10px',
                  display: 'inline-block',
                  minWidth: '24px',
                  textAlign: 'center',
                  background: 'rgba(42, 157, 143, 0.08)',
                  padding: '1px 5px',
                  borderRadius: '3px',
                  verticalAlign: 'top',
                  fontFeatureSettings: '"tnum"',
                  fontVariantNumeric: 'tabular-nums'
                }}>
                  {i + 1}
                </span>
                <span style={{
                  display: 'inline-block',
                  width: 'calc(100% - 40px)',
                  verticalAlign: 'top'
                }}>
                  {textoVersiculo}
                </span>
              </p>
            );
          })}
        </div>

        {window.innerWidth > 1200 && (
          <button
            onClick={scrollToSecondColumn}
            className="column-nav-button"
            title="Ir para o início da segunda coluna"
            style={{
              position: 'absolute',
              bottom: '20px',
              left: 'calc(25% - 75px)',
              background: 'linear-gradient(145deg, rgba(64, 201, 162, 0.95), rgba(42, 157, 143, 0.95))',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              color: '#ffffff',
              padding: '12px 24px',
              borderRadius: '50px',
              fontSize: '0.8rem',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(10, 41, 38, 0.25)',
              transition: 'all 0.3s ease',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              letterSpacing: '0.8px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap'
            }}
          >
            <span style={{ fontSize: '1rem' }}>↑</span>
            <span>Segunda coluna</span>
          </button>
        )}
      </div>
    );
  };

  return (
    <div style={{
      background: `
        radial-gradient(
          circle at 15% 25%,
          rgba(168, 230, 207, 0.95) 0%,
          rgba(110, 211, 184, 0.85) 25%,
          rgba(64, 201, 162, 0.75) 50%,
          rgba(42, 157, 143, 0.65) 100%
        ),
        linear-gradient(
          135deg,
          rgba(168, 230, 207, 0.3) 0%,
          rgba(64, 201, 162, 0.2) 100%
        )
      `,
      minHeight: '100vh',
      color: '#0a2926',
      padding: '60px 20px',
      position: 'relative',
      overflow: 'hidden'
    }}>

      {/* 🌍 BOTÃO DE IDIOMA GLOBAL (Top Right) */}
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL (Top Right) - REMOVIDO POIS JÁ EXISTE NO LAYOUT */}

      {/* Efeitos de fundo premium - multi-camadas */}
      <div style={{
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        background: `
          radial-gradient(
            circle at 80% 70%,
            rgba(64, 201, 162, 0.15) 0%,
            transparent 50%
          ),
          radial-gradient(
            circle at 20% 30%,
            rgba(168, 230, 207, 0.2) 0%,
            transparent 40%
          )
        `,
        zIndex: 0
      }} />

      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
        padding: '0 20px',
        paddingBottom: '60px'
      }}>
        <header style={{
          textAlign: 'center',
          marginBottom: '60px',
          position: 'relative'
        }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '3.8rem',
            fontFamily: "'Playfair Display', serif",
            fontSize: '3.8rem',
            color: '#004d40', // Verde Profundo Sólido para Contraste Máximo
            marginBottom: '25px',
            fontWeight: '900',
            textShadow: '0 3px 6px rgba(10, 41, 38, 0.15)',
            letterSpacing: '-0.5px',
            position: 'relative',
            display: 'inline-block'
          }}>
            {text.title}
            <span style={{
              position: 'absolute',
              bottom: '-10px',
              left: '10%',
              right: '10%',
              height: '3px',
              background: 'linear-gradient(90deg, transparent, #2a9d8f, transparent)',
              borderRadius: '3px'
            }} />
          </h1>

          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            position: 'relative'
          }}>
            {/* Botão para abrir o menu de livros */}
            <div ref={menuRef} style={{ position: 'relative' }}>
              <button
                onClick={toggleMenu}
                style={{
                  ...estiloBotaoMenu,
                  background: menuAberto
                    ? 'linear-gradient(145deg, #4ed2b5, #35b39d)'
                    : 'linear-gradient(145deg, #a8e6cf, #6ed3b8)',
                }}
              >
                <span>{translateBookName(selecao.livro)}</span>
                <span style={{
                  transform: menuAberto ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease',
                  fontSize: '0.8rem'
                }}>
                  ▼
                </span>
              </button>

              {menuAberto && (
                <div style={estiloDropdownContainer}>
                  {Object.entries(gruposBiblicos).map(([grupo, livrosGrupo]) => (
                    <div key={grupo} style={estiloGrupoAcordeao}>
                      <div
                        style={estiloCabecalhoGrupo}
                        onClick={() => toggleGrupo(grupo)}
                      >
                        <span>{translateGroup(grupo)}</span>
                        <span style={{
                          transform: gruposAbertos[grupo] ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s ease',
                          fontSize: '0.8rem'
                        }}>
                          ▼
                        </span>
                      </div>

                      <div style={{
                        ...estiloConteudoGrupo,
                        maxHeight: gruposAbertos[grupo] ? '500px' : '0',
                        padding: gruposAbertos[grupo] ? '15px 20px' : '0'
                      }}>
                        {livrosGrupo.map(livro => (
                          <button
                            key={livro}
                            onClick={() => handleTroca(livro, 1)}
                            style={{
                              ...estiloBotaoLivro,
                              background: selecao.livro === livro
                                ? 'linear-gradient(145deg, #40c9a2, #2a9d8f)'
                                : 'rgba(255, 255, 255, 0.9)',
                              color: selecao.livro === livro ? '#ffffff' : '#0a2926'
                            }}
                          >
                            {translateBookName(livro)}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Select de capítulos */}
            <div style={{
              background: 'linear-gradient(145deg, rgba(168, 230, 207, 0.9), rgba(110, 211, 184, 0.9))',
              padding: '8px 25px',
              borderRadius: '50px',
              boxShadow: '0 8px 24px rgba(10, 41, 38, 0.15)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: '700',
                color: '#0a2926',
                fontSize: '0.9rem'
              }}>
                {text.chapter}
              </span>

              <select
                value={selecao.cap}
                onChange={e => handleTroca(selecao.livro, Number(e.target.value))}
                style={{
                  background: '#5dbba0',
                  color: '#0a2926',
                  border: '1px solid rgba(42, 157, 143, 0.3)',
                  padding: '8px 20px',
                  borderRadius: '50px',
                  fontSize: '0.9rem',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: '600',
                  cursor: 'pointer',
                  outline: 'none',
                  minWidth: '120px'
                }}
              >
                {Array.from({ length: livros.find(l => l.name === selecao.livro)?.totalCapitulos || 0 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>

            {/* Toggle de Idioma REMOVIDO (Substituído pelo Global) */}
          </div>
        </header>

        {/* Botão flutuante anterior */}
        <button
          onClick={irParaAnterior}
          disabled={isAnimating}
          style={{
            position: 'fixed',
            top: '50%',
            left: 'calc(50% - 560px)',
            transform: 'translateY(-50%)',
            background: 'linear-gradient(145deg, #40c9a2, #2a9d8f)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#0a2926',
            width: '65px',
            height: '65px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isAnimating ? 'not-allowed' : 'pointer',
            borderRadius: '100%',
            fontSize: '1.8rem',
            zIndex: 101,
            opacity: isAnimating ? 0.5 : 1,
            boxShadow: `0 20px 40px rgba(10, 41, 38, 0.35), inset 0 -4px 8px rgba(0, 0, 0, 0.15), inset 0 4px 8px rgba(255, 255, 255, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)`,
            transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        >
          ‹
        </button>

        {/* Botão flutuante próximo */}
        <button
          onClick={irParaProximo}
          disabled={isAnimating}
          style={{
            position: 'fixed',
            top: '50%',
            right: 'calc(50% - 520px)',
            transform: 'translateY(-50%)',
            background: 'linear-gradient(145deg, #40c9a2, #2a9d8f)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: '#0a2926',
            width: '65px',
            height: '65px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isAnimating ? 'not-allowed' : 'pointer',
            borderRadius: '100%',
            fontSize: '1.8rem',
            zIndex: 101,
            opacity: isAnimating ? 0.5 : 1,
            boxShadow: `0 20px 40px rgba(10, 41, 38, 0.35), inset 0 -4px 8px rgba(0, 0, 0, 0.15), inset 0 4px 8px rgba(255, 255, 255, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)`,
            transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        >
          ›
        </button>

        {/* 📜 FLIPBOOK DE LEITURA PREMIUM */}
        <div ref={flipbookContainerRef}>
          <FlipbookEffect isAnimating={isAnimating} direction={animationDirection}>
            <ConteudoCapitulo />
          </FlipbookEffect>
        </div>

        <footer style={{
          marginTop: '80px',
          textAlign: 'center',
          color: '#0a2926',
          fontSize: '0.85rem',
          letterSpacing: '5px',
          textTransform: 'uppercase',
          fontWeight: '800',
          opacity: 0.5,
          textShadow: '0 1px 2px rgba(255, 255, 255, 0.6)',
          padding: '25px 0',
          borderTop: '1px solid rgba(10, 41, 38, 0.1)'
        }}>
          <div style={{ marginBottom: '5px' }}>{text.footerVer}</div>
          <div style={{ fontSize: '0.75rem', letterSpacing: '3px', opacity: 0.4 }}>
            {text.footerEd}
          </div>
        </footer>
      </div>

      <style>{`
        /* 📄 LAYOUT BASE DO PERGAMINHO - VISUAL PREMIUM DE PAPEL */
        /* 📄 LAYOUT BASE DO PERGAMINHO */
        .page-content {
          max-width: 900px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.25); /* Mais opacidade para garantir contraste */
          backdrop-filter: blur(15px);
          padding: 80px 100px;
          border-radius: 4px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          min-height: 80vh;

          position: relative;
          color: #000000; /* Texto Preto Puro */
        }

        .page-content p {
          color: #000000 !important;
          font-weight: 500 !important; /* Mais peso para nitidez */
        }
        


        .flipbook-container {
          perspective: 2000px;
          position: relative;
          z-index: 10;
        }

        .flipbook-page {
          transform-style: preserve-3d;
          transform-origin: center left;
          width: 100%;
          height: 100%;
          position: relative;
        }

        @keyframes dropdownFadeIn {
          from { opacity: 0; transform: translateY(-10px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (max-width: 1200px) {
          h1 { font-size: 3.2rem !important; }
          h2 { font-size: 2rem !important; margin-bottom: 50px !important; }
          .page-content { padding: 60px 50px !important; }
          button[style*="position: fixed"][style*="left"] { left: 20px !important; }
          button[style*="position: fixed"][style*="right"] { right: 20px !important; }
        }

        @media (max-width: 768px) {
          h1 { font-size: 2.8rem !important; }
          h2 { font-size: 1.8rem !important; letter-spacing: 3px !important; }
          .page-content { padding: 50px 40px !important; font-size: 1.05rem !important; line-height: 1.6 !important; }
          .dropdown-container { min-width: 250px !important; max-width: 85vw !important; }
          .botao-livro { flex: 1 0 calc(100% - 16px) !important; min-width: 100% !important; }
          button[style*="position: fixed"] { display: none !important; }
        }

        @keyframes flipIn {
          from { opacity: 0; transform: perspective(1000px) rotateY(-10deg) translateY(20px); }
          to { opacity: 1; transform: perspective(1000px) rotateY(0deg) translateY(0); }
        }

        .flipbook-container {
          animation: flipIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .page-flip-forward { animation: pageFlipForward 1.4s cubic-bezier(0.45, 0.05, 0.55, 0.95); }
        .page-flip-backward { animation: pageFlipBackward 1.4s cubic-bezier(0.45, 0.05, 0.55, 0.95); }

        @keyframes pageFlipForward {
          0% { opacity: 1; transform: perspective(2000px) rotateY(0deg) scale(1); filter: blur(0px); }
          25% { opacity: 0.9; transform: perspective(2000px) rotateY(-5deg) scale(0.98); filter: blur(0.5px); }
          50% { opacity: 0.6; transform: perspective(2000px) rotateY(-8deg) scale(0.96); filter: blur(1.5px); }
          75% { opacity: 0.9; transform: perspective(2000px) rotateY(-3deg) scale(0.98); filter: blur(0.5px); }
          100% { opacity: 1; transform: perspective(2000px) rotateY(0deg) scale(1); filter: blur(0px); }
        }

        @keyframes pageFlipBackward {
          0% { opacity: 1; transform: perspective(2000px) rotateY(0deg) scale(1); filter: blur(0px); }
          25% { opacity: 0.9; transform: perspective(2000px) rotateY(5deg) scale(0.98); filter: blur(0.5px); }
          50% { opacity: 0.6; transform: perspective(2000px) rotateY(8deg) scale(0.96); filter: blur(1.5px); }
          75% { opacity: 0.9; transform: perspective(2000px) rotateY(3deg) scale(0.98); filter: blur(0.5px); }
          100% { opacity: 1; transform: perspective(2000px) rotateY(0deg) scale(1); filter: blur(0px); }
        }

        .flipbook-page.turning .page-content { animation: contentBlur 0.8s ease; }
        @keyframes contentBlur {
          0%, 100% { filter: blur(0px); }
          50% { filter: blur(1px); }
        }
      `}</style>
    </div>
  );
}