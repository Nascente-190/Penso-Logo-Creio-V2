// src/pages/TextoBiblico.jsx
// Versão v33.0 — Premium Bible Reader with Flipbook Animation
import React, { useState, useEffect, useRef } from 'react';
import { bibliaService } from '../utils/bibliaService';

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

    // Define a direção da animação
    setAnimationDirection(direction);

    // Inicia a animação
    setIsAnimating(true);

    // Aguarda a animação antes de trocar o conteúdo
    setTimeout(() => {
      setSelecao({ livro: novoLivro, cap: novoCap });
      setVersiculos(bibliaService.obterCapitulo(dados, novoLivro, novoCap));

      // Finaliza a animação
      setTimeout(() => {
        setIsAnimating(false);
      }, 600);

      if (flipbookContainerRef.current) {
        const yOffset = -60;
        const y = flipbookContainerRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({
          top: y,
          behavior: 'smooth'
        });
      }
    }, 800);
  };

  const irParaProximo = () => {
    if (isAnimating) return; // Bloqueia se já estiver animando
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
    if (isAnimating) return; // Bloqueia se já estiver animando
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
    setGruposAbertos(prev => ({
      ...prev,
      [grupo]: !prev[grupo]
    }));
  };

  const toggleMenu = () => {
    setMenuAberto(!menuAberto);
    if (!menuAberto) {
      setGruposAbertos({});
    }
  };

  // 💎 ESTILO 3D PREMIUM: Botão do menu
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

  // 💎 ESTILO 3D: Dropdown de livros com acordeão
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

  // Conteúdo do capítulo para o flipbook
  const ConteudoCapitulo = () => {
    const contentRef = useRef(null);
    const columnsRef = useRef(null);
    const [showColumnNav, setShowColumnNav] = useState(false);

    const scrollToSecondColumn = () => {
      if (columnsRef.current) {
        // Pega a posição exata do início das colunas (onde está o primeiro versículo)
        const columnsRect = columnsRef.current.getBoundingClientRect();
        const absoluteTop = columnsRect.top + window.pageYOffset;

        // Scroll para o topo das colunas (início do primeiro versículo)
        // O offset negativo garante que o início da segunda coluna fique visível no topo
        window.scrollTo({
          top: absoluteTop - 80, // -80px para dar um espaço do topo da janela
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
          {selecao.livro} <span style={{ color: '#40c9a2', fontWeight: '800' }}>{selecao.cap}</span>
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
          {versiculos.map((v, i) => (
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
                {v}
              </span>
            </p>
          ))}
        </div>

        {/* Botão de navegação para segunda coluna - visível apenas em telas grandes */}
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
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(10, 41, 38, 0.4), 0 0 20px rgba(64, 201, 162, 0.3)';
              e.currentTarget.style.background = 'linear-gradient(145deg, rgba(78, 210, 181, 0.98), rgba(53, 179, 157, 0.98))';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(10, 41, 38, 0.25)';
              e.currentTarget.style.background = 'linear-gradient(145deg, rgba(64, 201, 162, 0.95), rgba(42, 157, 143, 0.95))';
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
            background: 'linear-gradient(135deg, #0a2926 0%, #2a9d8f 45%, #40c9a2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '25px',
            fontWeight: '900',
            textShadow: '0 3px 6px rgba(10, 41, 38, 0.15)',
            letterSpacing: '-0.5px',
            position: 'relative',
            display: 'inline-block'
          }}>
            Bíblia Sagrada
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
                  boxShadow: menuAberto ? `
                    10px 10px 20px rgba(139, 197, 181, 0.4),
                    -10px -10px 20px rgba(197, 255, 243, 0.4),
                    inset 2px 2px 4px rgba(255, 255, 255, 0.9)
                  ` : `
                    8px 8px 16px rgba(139, 197, 181, 0.3),
                    -8px -8px 16px rgba(197, 255, 243, 0.3),
                    inset 1px 1px 2px rgba(255, 255, 255, 0.8)
                  `
                }}
                onMouseOver={(e) => {
                  if (!menuAberto) {
                    e.currentTarget.style.boxShadow = `
                      10px 10px 20px rgba(139, 197, 181, 0.4),
                      -10px -10px 20px rgba(197, 255, 243, 0.4),
                      inset 2px 2px 4px rgba(255, 255, 255, 0.9)
                    `;
                  }
                }}
                onMouseOut={(e) => {
                  if (!menuAberto) {
                    e.currentTarget.style.boxShadow = `
                      8px 8px 16px rgba(139, 197, 181, 0.3),
                      -8px -8px 16px rgba(197, 255, 243, 0.3),
                      inset 1px 1px 2px rgba(255, 255, 255, 0.8)
                    `;
                  }
                }}
              >
                <span>{selecao.livro}</span>
                <span style={{
                  transform: menuAberto ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease',
                  fontSize: '0.8rem'
                }}>
                  ▼
                </span>
              </button>
              
              {/* Dropdown com acordeões dos livros */}
              {menuAberto && (
                <div style={estiloDropdownContainer}>
                  {Object.entries(gruposBiblicos).map(([grupo, livrosGrupo]) => (
                    <div key={grupo} style={estiloGrupoAcordeao}>
                      <div 
                        style={estiloCabecalhoGrupo}
                        onClick={() => toggleGrupo(grupo)}
                        onMouseOver={(e) => e.currentTarget.style.background = 'linear-gradient(145deg, rgba(64, 201, 162, 0.9), rgba(42, 157, 143, 0.9))'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'linear-gradient(145deg, rgba(64, 201, 162, 0.8), rgba(42, 157, 143, 0.8))'}
                      >
                        <span>{grupo}</span>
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
                              color: selecao.livro === livro ? '#ffffff' : '#0a2926',
                              fontWeight: selecao.livro === livro ? '700' : '600'
                            }}
                            onMouseOver={(e) => {
                              if (selecao.livro !== livro) {
                                e.currentTarget.style.background = 'linear-gradient(145deg, rgba(168, 230, 207, 0.9), rgba(110, 211, 184, 0.9))';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(10, 41, 38, 0.15)';
                              }
                            }}
                            onMouseOut={(e) => {
                              if (selecao.livro !== livro) {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 2px 6px rgba(10, 41, 38, 0.1)';
                              }
                            }}
                          >
                            {livro}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Select de capítulos mantido */}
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
                Capítulo:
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
                  boxShadow: 'inset 0 1px 3px rgba(10, 41, 38, 0.1)',
                  transition: 'all 0.3s ease',
                  minWidth: '120px'
                }}
                onMouseOver={(e) => e.currentTarget.style.boxShadow = 'inset 0 1px 3px rgba(10, 41, 38, 0.2), 0 0 0 2px rgba(64, 201, 162, 0.2)'}
                onMouseOut={(e) => e.currentTarget.style.boxShadow = 'inset 0 1px 3px rgba(10, 41, 38, 0.1)'}
              >
                {Array.from({ length: livros.find(l => l.name === selecao.livro)?.totalCapitulos || 0 }, (_, i) => (
                  <option key={i+1} value={i+1}>{i+1}</option>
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
            boxShadow: `
              0 20px 40px rgba(10, 41, 38, 0.35),
              inset 0 -4px 8px rgba(0, 0, 0, 0.15),
              inset 0 4px 8px rgba(255, 255, 255, 0.4),
              0 0 0 1px rgba(255, 255, 255, 0.1)
            `,
            transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
          onMouseOver={(e) => {
            if (!isAnimating) {
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.15) rotate(-10deg)';
              e.currentTarget.style.boxShadow = `
                0 25px 50px rgba(10, 41, 38, 0.5),
                inset 0 -4px 8px rgba(0, 0, 0, 0.2),
                inset 0 4px 8px rgba(255, 255, 255, 0.5),
                0 0 25px rgba(64, 201, 162, 0.35)
              `;
              e.currentTarget.style.background = 'linear-gradient(145deg, #4ed2b5, #35b39d)';
            }
          }}
          onMouseOut={(e) => {
            if (!isAnimating) {
              e.currentTarget.style.transform = 'translateY(-50%) scale(1) rotate(0)';
              e.currentTarget.style.boxShadow = `
                0 20px 40px rgba(10, 41, 38, 0.35),
                inset 0 -4px 8px rgba(0, 0, 0, 0.15),
                inset 0 4px 8px rgba(255, 255, 255, 0.4),
                0 0 0 1px rgba(255, 255, 255, 0.1)
              `;
              e.currentTarget.style.background = 'linear-gradient(145deg, #40c9a2, #2a9d8f)';
            }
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
            boxShadow: `
              0 20px 40px rgba(10, 41, 38, 0.35),
              inset 0 -4px 8px rgba(0, 0, 0, 0.15),
              inset 0 4px 8px rgba(255, 255, 255, 0.4),
              0 0 0 1px rgba(255, 255, 255, 0.1)
            `,
            transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.15) rotate(10deg)';
            e.currentTarget.style.boxShadow = `
              0 25px 50px rgba(10, 41, 38, 0.5),
              inset 0 -4px 8px rgba(0, 0, 0, 0.2),
              inset 0 4px 8px rgba(255, 255, 255, 0.5),
              0 0 25px rgba(64, 201, 162, 0.35)
            `;
            e.currentTarget.style.background = 'linear-gradient(145deg, #4ed2b5, #35b39d)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(-50%) scale(1) rotate(0)';
            e.currentTarget.style.boxShadow = `
              0 20px 40px rgba(10, 41, 38, 0.35),
              inset 0 -4px 8px rgba(0, 0, 0, 0.15),
              inset 0 4px 8px rgba(255, 255, 255, 0.4),
              0 0 0 1px rgba(255, 255, 255, 0.1)
            `;
            e.currentTarget.style.background = 'linear-gradient(145deg, #40c9a2, #2a9d8f)';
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
          <div style={{ marginBottom: '5px' }}>Nova Versão Internacional — NVI</div>
          <div style={{ fontSize: '0.75rem', letterSpacing: '3px', opacity: 0.4 }}>
            PENSOLOGOCREIO • EDITION PREMIUM
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes dropdownFadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Flipbook styles */
        .flipbook-container {
          position: relative;
          width: 100%;
          perspective: 2000px;
          margin: 40px 0;
        }

        .flipbook-page {
          position: relative;
          width: 100%;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.645, 0.045, 0.355, 1);
          transform-origin: left center;
          box-shadow: 0 40px 120px rgba(10, 41, 38, 0.3),
                      inset 0 1px 0 rgba(255, 255, 255, 0.9),
                      inset 0 -1px 0 rgba(10, 41, 38, 0.08),
                      0 8px 24px rgba(10, 41, 38, 0.12),
                      0 0 0 1px rgba(255, 255, 255, 0.4);
          border-radius: 3.5rem;
          border: 1px solid rgba(255, 255, 255, 0.7);
          background: linear-gradient(145deg, rgba(168, 230, 207, 0.95), rgba(110, 211, 184, 0.90));
          overflow: visible;
        }

        .flipbook-page.turning {
          z-index: 100;
        }

        .page {
          width: 100%;
          backface-visibility: hidden;
          border-radius: 3.5rem;
        }

        .page-front {
          transform: rotateY(0deg);
          z-index: 2;
        }

        .page-back {
          transform: rotateY(180deg);
          position: absolute;
          top: 0;
          left: 0;
        }

        .page-content {
          padding: 70px 80px;
          position: relative;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.40), rgba(255, 255, 255, 0.25));
          border-radius: 3rem;
          color: #0a2926;
          font-family: "'Cormorant Garamond', serif";
          lineHeight: 1.65;
          fontSize: 1.125rem;
          backdropFilter: blur(10px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .page-flip-forward .page-content,
        .page-flip-backward .page-content {
          animation: contentFade 1.4s cubic-bezier(0.45, 0.05, 0.55, 0.95);
        }

        @keyframes contentFade {
          0% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
          100% {
            opacity: 1;
          }
        }

        .flipbook-page.turn-next {
          animation: turnNext 0.8s cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
        }

        .flipbook-page.turn-prev {
          animation: turnPrev 0.8s cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
        }

        @keyframes turnNext {
          0% {
            transform: rotateY(0deg);
          }
          25% {
            transform: rotateY(-15deg);
          }
          50% {
            transform: rotateY(-90deg);
          }
          75% {
            transform: rotateY(-165deg);
          }
          100% {
            transform: rotateY(-180deg);
          }
        }

        @keyframes turnPrev {
          0% {
            transform: rotateY(-180deg);
          }
          25% {
            transform: rotateY(-165deg);
          }
          50% {
            transform: rotateY(-90deg);
          }
          75% {
            transform: rotateY(-15deg);
          }
          100% {
            transform: rotateY(0deg);
          }
        }

        .page-shadow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 3;
          opacity: 0;
          transition: opacity 0.3s ease;
          background: radial-gradient(circle at 50% 50%,
                      rgba(0,0,0,0.1) 0%,
                      transparent 50%);
        }

        .flipbook-page.turning .page-shadow {
          opacity: 1;
        }

        .flipbook-page.turn-next .page-shadow {
          background: radial-gradient(circle at 0% 50%,
                      rgba(0,0,0,0.15) 0%,
                      transparent 50%);
        }

        .flipbook-page.turn-prev .page-shadow {
          background: radial-gradient(circle at 100% 50%,
                      rgba(0,0,0,0.15) 0%,
                      transparent 50%);
        }

        /* Efeito de lombada entre colunas */
        .bible-columns {
          column-rule: 1px solid rgba(42, 157, 143, 0.15);
          position: relative;
        }

        @media (min-width: 1201px) {
          /* Sombra/profundidade da lombada */
          .bible-columns::before {
            content: '';
            position: absolute;
            left: 50%;
            top: 0;
            bottom: 0;
            width: 40px;
            transform: translateX(-50%);
            background: linear-gradient(
              to right,
              transparent 0%,
              rgba(10, 41, 38, 0.03) 15%,
              rgba(10, 41, 38, 0.08) 35%,
              rgba(42, 157, 143, 0.12) 50%,
              rgba(10, 41, 38, 0.08) 65%,
              rgba(10, 41, 38, 0.03) 85%,
              transparent 100%
            );
            pointer-events: none;
            z-index: 1;
          }

          /* Linha de costura da lombada */
          .bible-columns::after {
            content: '';
            position: absolute;
            left: 50%;
            top: 5%;
            bottom: 5%;
            width: 2px;
            transform: translateX(-50%);
            background: repeating-linear-gradient(
              to bottom,
              rgba(42, 157, 143, 0.25) 0px,
              rgba(42, 157, 143, 0.25) 8px,
              transparent 8px,
              transparent 16px
            );
            pointer-events: none;
            z-index: 2;
            box-shadow:
              0 0 8px rgba(42, 157, 143, 0.15),
              inset 0 0 2px rgba(10, 41, 38, 0.2);
          }
        }

        /* Botão de navegação entre colunas */
        .column-nav-button {
          animation: pulseGlow 2s ease-in-out infinite;
        }

        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(10, 41, 38, 0.25);
          }
          50% {
            box-shadow: 0 4px 20px rgba(64, 201, 162, 0.5), 0 0 15px rgba(42, 157, 143, 0.3);
          }
        }

        /* Barra de rolagem harmonizada */
        .bible-dropdown {
          scrollbar-width: thin !important;
          scrollbar-color: rgba(42, 157, 143, 0.6) rgba(168, 230, 207, 0.2) !important;
        }

        .bible-dropdown::-webkit-scrollbar {
          width: 8px !important;
        }

        .bible-dropdown::-webkit-scrollbar-track {
          background: rgba(168, 230, 207, 0.2) !important;
          border-radius: 4px !important;
        }

        .bible-dropdown::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, rgba(42, 157, 143, 0.5), rgba(64, 201, 162, 0.5)) !important;
          border-radius: 4px !important;
          border: 1px solid rgba(255, 255, 255, 0.3) !important;
        }

        select option {
          background: linear-gradient(145deg, #a8e6cf, #6ed3b8);
          color: #0a2926;
          font-weight: 600;
          padding: 10px 20px;
        }

        select option:hover,
        select option:focus {
          background: linear-gradient(145deg, #6ed3b8, #4ed2b5) !important;
        }

        /* Responsividade premium */
        @media (max-width: 1350px) {
          button[style*="position: fixed"] {
            transform: translateY(-50%) scale(0.9) !important;
            width: 55px !important;
            height: 55px !important;
            font-size: 1.5rem !important;
          }

          button[style*="position: fixed"]:hover {
            transform: translateY(-50%) scale(1) !important;
          }
        }

        @media (max-width: 1200px) {
          h1 {
            font-size: 3.2rem !important;
          }

          h2 {
            font-size: 2rem !important;
            margin-bottom: 50px !important;
          }

          .page-content {
            padding: 60px 50px !important;
          }

          button[style*="position: fixed"][style*="left"] {
            left: 20px !important;
          }

          button[style*="position: fixed"][style*="right"] {
            right: 20px !important;
          }
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 2.8rem !important;
          }

          h2 {
            font-size: 1.8rem !important;
            letterSpacing: 3px !important;
          }

          .page-content {
            padding: 50px 40px !important;
            font-size: 1.05rem !important;
            lineHeight: 1.6 !important;
          }

          .dropdown-container {
            min-width: 250px !important;
            max-width: 85vw !important;
          }

          .botao-livro {
            flex: 1 0 calc(100% - 16px) !important;
            min-width: 100% !important;
          }

          /* Esconder botões flutuantes em mobile */
          button[style*="position: fixed"] {
            display: none !important;
          }
        }

        @keyframes flipIn {
          from {
            opacity: 0;
            transform: perspective(1000px) rotateY(-10deg) translateY(20px);
          }
          to {
            opacity: 1;
            transform: perspective(1000px) rotateY(0deg) translateY(0);
          }
        }

        .flipbook-container {
          animation: flipIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        /* Animações suaves de virada de página */
        .page-flip-forward {
          animation: pageFlipForward 1.4s cubic-bezier(0.45, 0.05, 0.55, 0.95);
        }

        .page-flip-backward {
          animation: pageFlipBackward 1.4s cubic-bezier(0.45, 0.05, 0.55, 0.95);
        }

        @keyframes pageFlipForward {
          0% {
            opacity: 1;
            transform: perspective(2000px) rotateY(0deg) scale(1);
            filter: blur(0px);
          }
          25% {
            opacity: 0.9;
            transform: perspective(2000px) rotateY(-5deg) scale(0.98);
            filter: blur(0.5px);
          }
          50% {
            opacity: 0.6;
            transform: perspective(2000px) rotateY(-8deg) scale(0.96);
            filter: blur(1.5px);
          }
          75% {
            opacity: 0.9;
            transform: perspective(2000px) rotateY(-3deg) scale(0.98);
            filter: blur(0.5px);
          }
          100% {
            opacity: 1;
            transform: perspective(2000px) rotateY(0deg) scale(1);
            filter: blur(0px);
          }
        }

        @keyframes pageFlipBackward {
          0% {
            opacity: 1;
            transform: perspective(2000px) rotateY(0deg) scale(1);
            filter: blur(0px);
          }
          25% {
            opacity: 0.9;
            transform: perspective(2000px) rotateY(5deg) scale(0.98);
            filter: blur(0.5px);
          }
          50% {
            opacity: 0.6;
            transform: perspective(2000px) rotateY(8deg) scale(0.96);
            filter: blur(1.5px);
          }
          75% {
            opacity: 0.9;
            transform: perspective(2000px) rotateY(3deg) scale(0.98);
            filter: blur(0.5px);
          }
          100% {
            opacity: 1;
            transform: perspective(2000px) rotateY(0deg) scale(1);
            filter: blur(0px);
          }
        }

        /* Efeito de desfoque durante a virada */
        .flipbook-page.turning .page-content {
          animation: contentBlur 0.8s ease;
        }

        @keyframes contentBlur {
          0%, 100% {
            filter: blur(0px);
          }
          50% {
            filter: blur(1px);
          }
        }
      `}</style>
    </div>
  );
}