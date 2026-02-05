// src/pages/TextoBiblico.jsx
// Versão v34.0 — Premium Bible Reader with Flipbook Animation & Bilingual Support
import React, { useState, useEffect, useRef } from 'react';
import { bibliaService } from '../utils/bibliaService';
import { useLanguage } from '../hooks/useLanguage';
import ShareBar from '../components/ShareBar';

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
const FlipbookEffect = ({ children, isAnimating, direction, type }) => (
  <div className="flipbook-container">
    <div className={`flipbook-page ${isAnimating
      ? (type === 'selection'
        ? 'page-selection-anim'
        : (direction === 'backward' ? 'page-flip-backward' : 'page-flip-forward'))
      : ''
      }`}>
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
  const [animationType, setAnimationType] = useState('flip'); // 'flip' ou 'selection'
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

  const handleTroca = (novoLivro, novoCap, direction = 'forward', type = 'flip') => {
    setMenuAberto(false);
    setAnimationDirection(direction);
    setAnimationType(type);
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

  // 💎 ESTILO 3D PREMIUM: Botão do menu e Dropdowns (GOLD VERSION)
  const estiloBotaoMenu = {
    background: 'linear-gradient(145deg, #1a1a1a, #2a2a2a)',
    color: '#D4AF37',
    border: '1px solid rgba(212, 175, 55, 0.4)',
    padding: '12px 28px',
    borderRadius: '50px',
    fontSize: '0.95rem',
    fontFamily: "'Inter', sans-serif",
    fontWeight: '700',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    cursor: 'pointer',
    outline: 'none',
    boxShadow: `8px 8px 16px rgba(0, 0, 0, 0.4), -8px -8px 16px rgba(40, 40, 40, 0.2), inset 1px 1px 2px rgba(255, 255, 255, 0.05)`,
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
    background: 'rgba(20, 20, 20, 0.95)',
    backdropFilter: 'blur(25px) saturate(180%)',
    borderRadius: '2rem',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    boxShadow: `0 40px 80px rgba(0, 0, 0, 0.8), inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.5)`,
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
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(212, 175, 55, 0.1)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
  };

  const estiloCabecalhoGrupo = {
    padding: '15px 20px',
    background: 'linear-gradient(145deg, rgba(212, 175, 55, 0.1), rgba(180, 140, 20, 0.1))',
    color: '#D4AF37',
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
    background: 'rgba(30, 30, 30, 0.8)',
    color: '#EDEDED',
    border: '1px solid rgba(212, 175, 55, 0.1)',
    padding: '10px 15px',
    borderRadius: '50px',
    fontSize: '0.85rem',
    fontFamily: "'Inter', sans-serif",
    fontWeight: '600',
    cursor: 'pointer',
    outline: 'none',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
    transition: 'all 0.2s ease',
    flex: '1 0 calc(50% - 8px)',
    minWidth: '120px'
  };

  // 💎 ESTILO: Botão de Idioma
  const estiloBotaoIdioma = {
    background: 'rgba(212, 175, 55, 0.1)',
    border: '1px solid rgba(212, 175, 55, 0.4)',
    color: '#D4AF37',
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
          lineHeight: '1.6', // Compactado para leitura fluida
          fontSize: '1.18rem', // Tamanho ideal para leitura densa
          fontFamily: "'Cormorant Garamond', serif",
          padding: '30px 0',
          position: 'relative'
        }}
      >
        <h2 style={{
          textAlign: 'center',
          fontFamily: "'Playfair Display', serif",
          textTransform: 'uppercase',
          letterSpacing: '3px',
          color: '#5c4033', // Marrom Café Vintage
          fontSize: '2rem',
          marginBottom: '40px',
          fontWeight: '800',
          textShadow: 'none',
          position: 'relative',
          paddingBottom: '20px'
        }}>
          <span style={{
            position: 'absolute',
            bottom: 0,
            left: '35%',
            right: '35%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #8B4513, transparent)', // Linha Sépia
            borderRadius: '1px'
          }} />
          {translateBookName(selecao.livro)} <span style={{ color: 'inherit', fontWeight: '900' }}>{selecao.cap}</span>
        </h2>

        <div
          ref={columnsRef}
          style={{
            columnCount: window.innerWidth > 1200 ? 2 : 1,
            columnGap: '60px', // Gap reduzido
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
                  marginBottom: '0.85rem', // Versículos mais unidos
                  textAlign: 'justify',
                  position: 'relative',
                  breakInside: 'avoid',
                  paddingLeft: i % 10 === 0 ? '22px' : '0',
                  paddingRight: '5px',
                  hyphens: 'auto',
                  fontSize: '1.18rem',
                  lineHeight: '1.6',
                  color: '#000000' // Forçando cor Preta (Pedido User)
                }}
              >
                {i % 10 === 0 && (
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: '4px',
                    bottom: '4px',
                    width: '2px',
                    background: 'linear-gradient(to bottom, transparent, #8B4513, #5c4033, transparent)',
                    borderRadius: '1px',
                    opacity: 0.6
                  }} />
                )}
                <span style={{
                  color: '#8B4513', // Marrom Sépia (SaddleBrown)
                  fontWeight: '800',
                  fontSize: '0.8rem',
                  marginRight: '8px',
                  display: 'inline-block',
                  minWidth: '20px',
                  textAlign: 'center',
                  background: 'rgba(139, 69, 19, 0.08)',
                  padding: '0px 4px',
                  borderRadius: '3px',
                  verticalAlign: 'baseline',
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
              background: 'linear-gradient(145deg, #1a1a1a, #2a2a2a)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              color: '#D4AF37',
              padding: '12px 24px',
              borderRadius: '50px',
              fontSize: '0.8rem',
              fontFamily: "'Inter', sans-serif",
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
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
            <span>{text.secondCol}</span>
          </button>
        )}

        <div style={{ textAlign: 'center', marginTop: '60px', paddingBottom: '20px' }}>
          <ShareBar
            title={`${translateBookName(selecao.livro)} ${selecao.cap} — Bíblia Sagrada`}
            url={window.location.href}
          />
        </div>

      </div>
    );
  };

  return (
    <div style={{
      background: '#010b0a', /* Fundo Dark Profundo */
      backgroundImage: `
        radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.15) 0%, transparent 50%),
        linear-gradient(to bottom, #010b0a, #050505)
      `,
      minHeight: '100vh',
      color: '#EDEDED',
      padding: '60px 20px',
      position: 'relative',
      overflow: 'hidden'
    }}>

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
            rgba(212, 175, 55, 0.05) 0%,
            transparent 50%
          ),
          radial-gradient(
            circle at 20% 30%,
            rgba(212, 175, 55, 0.08) 0%,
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

            color: '#F5E3A1', // Dourado Claro
            marginBottom: '25px',
            fontWeight: '900',
            textShadow: '0 3px 6px rgba(0, 0, 0, 0.5)',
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
              background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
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
                    ? 'linear-gradient(145deg, #2a2a2a, #151515)'
                    : 'linear-gradient(145deg, #1a1a1a, #2a2a2a)',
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
                            onClick={() => handleTroca(livro, 1, 'forward', 'selection')}
                            style={{
                              ...estiloBotaoLivro,
                              background: selecao.livro === livro
                                ? 'linear-gradient(145deg, #D4AF37, #B59326)'
                                : 'rgba(30, 30, 30, 0.6)',
                              color: selecao.livro === livro ? '#000' : '#D4AF37',
                              borderColor: selecao.livro === livro ? '#D4AF37' : 'rgba(212, 175, 55, 0.2)'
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
              background: 'linear-gradient(145deg, rgba(30, 30, 30, 0.9), rgba(50, 50, 50, 0.9))',
              padding: '8px 25px',
              borderRadius: '50px',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: '700',
                color: '#D4AF37',
                fontSize: '0.9rem'
              }}>
                {text.chapter}
              </span>

              <select
                value={selecao.cap}
                onChange={e => handleTroca(selecao.livro, Number(e.target.value), 'forward', 'selection')}
                style={{
                  background: '#1a1a1a',
                  color: '#D4AF37',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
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
            background: 'linear-gradient(145deg, #1a1a1a, #2a2a2a)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            color: '#D4AF37',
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
            boxShadow: `0 20px 40px rgba(0, 0, 0, 0.6), inset 0 -4px 8px rgba(0, 0, 0, 0.5), inset 0 4px 8px rgba(255, 255, 255, 0.1), 0 0 0 1px rgba(212, 175, 55, 0.1)`,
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
            background: 'linear-gradient(145deg, #1a1a1a, #2a2a2a)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            color: '#D4AF37',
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
            boxShadow: `0 20px 40px rgba(0, 0, 0, 0.6), inset 0 -4px 8px rgba(0, 0, 0, 0.5), inset 0 4px 8px rgba(255, 255, 255, 0.1), 0 0 0 1px rgba(212, 175, 55, 0.1)`,
            transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        >
          ›
        </button>

        {/* 📜 FLIPBOOK DE LEITURA PREMIUM */}
        <div ref={flipbookContainerRef}>
          <FlipbookEffect isAnimating={isAnimating} direction={animationDirection} type={animationType}>
            <ConteudoCapitulo />
          </FlipbookEffect>
        </div>

        <footer style={{
          marginTop: '80px',
          textAlign: 'center',
          color: '#D4AF37',
          fontSize: '0.85rem',
          letterSpacing: '5px',
          textTransform: 'uppercase',
          fontWeight: '800',
          opacity: 0.5,
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)',
          padding: '25px 0',
          borderTop: '1px solid rgba(212, 175, 55, 0.1)'
        }}>
          <div style={{ marginBottom: '5px' }}>{text.footerVer}</div>
          <div style={{ fontSize: '0.75rem', letterSpacing: '3px', opacity: 0.4 }}>
            {text.footerEd}
          </div>
        </footer>
      </div>

      <style>{`
        /* 📄 LAYOUT BASE DO PERGAMINHO - VISUAL PREMIUM DE PAPEL */
        /* 📄 LAYOUT BASE DO PERGAMINHO - DARK MODE PREMIUM */
        .page-content {
          max-width: 900px;
          margin: 0 auto;
          /* 📜 AGED PARCHMENT MODE (Pastel Envelhecido & Nobre) */
          background: #F0EAD6; /* Eggshell / Pergaminho Quente */
          background-image: linear-gradient(to bottom, rgba(255,255,255,0.4), rgba(0,0,0,0.02)); /* Textura sutil */
          box-shadow: 
            0 15px 50px rgba(0,0,0,0.7), 
            0 0 0 1px rgba(160, 120, 40, 0.2), /* Borda Ouro Velho */
            inset 0 0 120px rgba(139, 69, 19, 0.05); /* Envelhecimento nas bordas */
          padding: 80px 100px;
          border-radius: 12px; /* Bordas Suavizadas */
          min-height: 80vh;
          position: relative;
          color: #2F1B10; /* Tinta Café Profundo */
        }

        .page-content p {
          color: #2F1B10 !important; /* Tinta Café */
          font-weight: 500 !important;
          text-shadow: none !important;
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

        /* 🆕 Animação de Seleção (Fade/Zoom) */
        .page-selection-anim {
          animation: selectionFade 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes selectionFade {
          0% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
          30% { opacity: 0; transform: scale(0.98) translateY(10px); filter: blur(4px); }
          70% { opacity: 0; transform: scale(0.98) translateY(10px); filter: blur(4px); }
          100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
        }

        .page-content p {
          color: #9E9E9E !important; /* Cinza Médio (Drástica redução de brilho) */
          font-weight: 400 !important; /* Peso normal para manter legibilidade com cor mais escura */
          letter-spacing: 0.01em;
          text-shadow: none;
        }
        
        .bible-columns {
           /* Claridade real: Fundo sutilmente mais claro/luminoso (não preto) */
           background: rgba(255, 255, 255, 0.06); 
           padding: 40px; 
           border-radius: 12px;
           box-shadow: inset 0 0 40px rgba(0,0,0,0.2); /* Sombra interna mais suave */
           border: 1px solid rgba(255,255,255,0.08);
           backdrop-filter: blur(5px); /* Desfoque local para suavizar fundo */
        }

        @keyframes dropdownFadeIn {
          from { opacity: 0; transform: translateY(-10px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (max-width: 1200px) {
          h1 { font-size: 3.2rem !important; }
          h2 { font-size: 2rem !important; margin-bottom: 50px !important; }
          .page-content { padding: 60px 40px !important; }
          button[style*="position: fixed"][style*="left"] { left: 10px !important; width: 50px !important; height: 50px !important; font-size: 1.4rem !important; }
          button[style*="position: fixed"][style*="right"] { right: 10px !important; width: 50px !important; height: 50px !important; font-size: 1.4rem !important; }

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