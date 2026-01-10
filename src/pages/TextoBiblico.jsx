// src/pages/TextoBiblico.jsx
// Versão v31.0 — Aqua Glass & 3D Premium Edition
import React, { useState, useEffect, useRef } from 'react';
import { bibliaService } from '../utils/bibliaService';

export default function TextoBiblico() {
  const [dados, setDados] = useState(null);
  const [livros, setLivros] = useState([]);
  const [selecao, setSelecao] = useState({ livro: 'Gênesis', cap: 1 });
  const [versiculos, setVersiculos] = useState([]);
  
  const topoTextoRef = useRef(null);

  useEffect(() => {
    bibliaService.carregar().then(d => {
      if (d) {
        setDados(d);
        const lista = bibliaService.listarLivros(d);
        setLivros(lista);
        setVersiculos(bibliaService.obterCapitulo(d, 'Gênesis', 1));
      }
    });
  }, []);

  const handleTroca = (novoLivro, novoCap) => {
    setSelecao({ livro: novoLivro, cap: novoCap });
    setVersiculos(bibliaService.obterCapitulo(dados, novoLivro, novoCap));
    
    if (topoTextoRef.current) {
      const yOffset = -40; 
      const y = topoTextoRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const irParaProximo = () => {
    const indexLivroAtual = livros.findIndex(l => l.name === selecao.livro);
    if (indexLivroAtual === -1) return;
    const totalCapitulosAtual = livros[indexLivroAtual].totalCapitulos;
    if (selecao.cap < totalCapitulosAtual) {
      handleTroca(selecao.livro, selecao.cap + 1);
    } else if (indexLivroAtual < livros.length - 1) {
      handleTroca(livros[indexLivroAtual + 1].name, 1);
    }
  };

  const irParaAnterior = () => {
    const indexLivroAtual = livros.findIndex(l => l.name === selecao.livro);
    if (indexLivroAtual === -1) return;
    if (selecao.cap > 1) {
      handleTroca(selecao.livro, selecao.cap - 1);
    } else if (indexLivroAtual > 0) {
      const livroAnterior = livros[indexLivroAtual - 1];
      handleTroca(livroAnterior.name, livroAnterior.totalCapitulos);
    }
  };

  // 💎 ESTILO 3D PREMIUM: Seletores com gradiente e profundidade
  const estiloSelect = {
    background: 'linear-gradient(145deg, #a8e6cf, #6ed3b8)',
    color: '#0a2926',
    border: '1px solid rgba(255, 255, 255, 0.4)',
    padding: '14px 30px',
    borderRadius: '50px',
    fontSize: '0.95rem',
    fontFamily: "'Inter', sans-serif",
    fontWeight: '700',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    cursor: 'pointer',
    outline: 'none',
    boxShadow: `
      8px 8px 16px #8bc5b5,
      -8px -8px 16px #c5fff3,
      inset 1px 1px 2px rgba(255, 255, 255, 0.8)
    `,
    transition: 'all 0.3s ease'
  };

  // 💎 ESTILO 3D: Botões flutuantes com efeito de relevo exagerado
  const estiloBotaoFlutuante = {
    position: 'fixed',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'linear-gradient(145deg, #40c9a2, #2a9d8f)',
    border: 'none',
    color: '#0a2926',
    width: '70px',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    borderRadius: '100%',
    fontSize: '2rem',
    zIndex: 100,
    boxShadow: `
      0 20px 40px rgba(10, 41, 38, 0.4),
      inset 0 -6px 10px rgba(0, 0, 0, 0.2),
      inset 0 4px 10px rgba(255, 255, 255, 0.4)
    `,
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
  };

  return (
    <div style={{ 
      // 💡 FUNDO DINÂMICO: Gradiente complexo turquesa/verde água
      background: `
        radial-gradient(
          circle at 20% 30%,
          #a8e6cf 0%,
          #6ed3b8 30%,
          #40c9a2 60%,
          #2a9d8f 100%
        )
      `, 
      minHeight: '100vh', 
      color: '#0a2926', 
      padding: '80px 20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* Efeitos de fundo decorativos */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: `
          radial-gradient(
            circle at 70% 60%,
            rgba(168, 230, 207, 0.3) 0%,
            rgba(110, 211, 184, 0.2) 20%,
            transparent 50%
          )
        `,
        zIndex: 0
      }} />
      
      <button 
        onClick={irParaAnterior} 
        style={{ ...estiloBotaoFlutuante, left: 'calc(50% - 550px)', zIndex: 101 }}
        onMouseOver={(e) => { 
          e.currentTarget.style.transform = 'translateY(-50%) scale(1.25) rotate(-15deg)';
          e.currentTarget.style.boxShadow = `
            0 25px 50px rgba(10, 41, 38, 0.6),
            inset 0 -6px 10px rgba(0, 0, 0, 0.25),
            inset 0 4px 10px rgba(255, 255, 255, 0.5)
          `;
        }}
        onMouseOut={(e) => { 
          e.currentTarget.style.transform = 'translateY(-50%) scale(1) rotate(0)';
          e.currentTarget.style.boxShadow = `
            0 20px 40px rgba(10, 41, 38, 0.4),
            inset 0 -6px 10px rgba(0, 0, 0, 0.2),
            inset 0 4px 10px rgba(255, 255, 255, 0.4)
          `;
        }}
      >
        ‹
      </button>

      <button 
        onClick={irParaProximo} 
        style={{ ...estiloBotaoFlutuante, right: 'calc(50% - 550px)', zIndex: 101 }}
        onMouseOver={(e) => { 
          e.currentTarget.style.transform = 'translateY(-50%) scale(1.25) rotate(15deg)';
          e.currentTarget.style.boxShadow = `
            0 25px 50px rgba(10, 41, 38, 0.6),
            inset 0 -6px 10px rgba(0, 0, 0, 0.25),
            inset 0 4px 10px rgba(255, 255, 255, 0.5)
          `;
        }}
        onMouseOut={(e) => { 
          e.currentTarget.style.transform = 'translateY(-50%) scale(1) rotate(0)';
          e.currentTarget.style.boxShadow = `
            0 20px 40px rgba(10, 41, 38, 0.4),
            inset 0 -6px 10px rgba(0, 0, 0, 0.2),
            inset 0 4px 10px rgba(255, 255, 255, 0.4)
          `;
        }}
      >
        ›
      </button>

      <div style={{ maxWidth: '920px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <header style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h1 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: '4.5rem', 
            background: 'linear-gradient(135deg, #0a2926 0%, #2a9d8f 50%, #40c9a2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '30px',
            fontWeight: '900',
            textShadow: '0 4px 8px rgba(10, 41, 38, 0.2)',
            letterSpacing: '-0.5px'
          }}>
            Bíblia Sagrada
          </h1>
          
          <div style={{ display: 'flex', gap: '25px', justifyContent: 'center' }}>
            <select 
              value={selecao.livro} 
              onChange={e => handleTroca(e.target.value, 1)} 
              style={estiloSelect}
              onMouseOver={(e) => e.currentTarget.style.boxShadow = `
                10px 10px 20px #8bc5b5,
                -10px -10px 20px #c5fff3,
                inset 2px 2px 4px rgba(255, 255, 255, 0.9)
              `}
              onMouseOut={(e) => e.currentTarget.style.boxShadow = `
                8px 8px 16px #8bc5b5,
                -8px -8px 16px #c5fff3,
                inset 1px 1px 2px rgba(255, 255, 255, 0.8)
              `}
            >
              {livros.map(l => <option key={l.name} value={l.name}>{l.name}</option>)}
            </select>

            <select 
              value={selecao.cap} 
              onChange={e => handleTroca(selecao.livro, Number(e.target.value))} 
              style={estiloSelect}
              onMouseOver={(e) => e.currentTarget.style.boxShadow = `
                10px 10px 20px #8bc5b5,
                -10px -10px 20px #c5fff3,
                inset 2px 2px 4px rgba(255, 255, 255, 0.9)
              `}
              onMouseOut={(e) => e.currentTarget.style.boxShadow = `
                8px 8px 16px #8bc5b5,
                -8px -8px 16px #c5fff3,
                inset 1px 1px 2px rgba(255, 255, 255, 0.8)
              `}
            >
              {Array.from({ length: livros.find(l => l.name === selecao.livro)?.totalCapitulos || 0 }, (_, i) => (
                <option key={i+1} value={i+1}>Capítulo {i+1}</option>
              ))}
            </select>
          </div>
        </header>

        {/* 📜 CAIXA DE TEXTO COM GLASSMORPHISM 3D AVANÇADO */}
        <article 
          ref={topoTextoRef}
          style={{ 
            lineHeight: '1.9', 
            fontSize: '1.3rem', 
            fontFamily: "'Cormorant Garamond', serif", 
            padding: '100px 80px',
            background: 'rgba(255, 255, 255, 0.82)', 
            backdropFilter: 'blur(30px)',
            color: '#0a2926',                       
            borderRadius: '4rem',
            boxShadow: `
              0 50px 150px rgba(10, 41, 38, 0.35),
              inset 0 1px 0 rgba(255, 255, 255, 0.8),
              inset 0 -1px 0 rgba(0, 0, 0, 0.1),
              0 10px 30px rgba(10, 41, 38, 0.15)
            `,
            border: '1px solid rgba(255, 255, 255, 0.6)',
            transform: 'perspective(1500px) rotateX(2deg)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Efeito de brilho interno */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)',
            zIndex: 2
          }} />
          
          <h2 style={{ 
            textAlign: 'center', 
            fontFamily: "'Playfair Display', serif",
            textTransform: 'uppercase',
            letterSpacing: '5px',
            color: '#2a9d8f', 
            fontSize: '2.5rem', 
            marginBottom: '80px', 
            fontWeight: '700',
            textShadow: '0 2px 4px rgba(10, 41, 38, 0.2)',
            position: 'relative'
          }}>
            {/* Linha decorativa */}
            <span style={{
              position: 'absolute',
              top: '50%',
              left: '20%',
              right: '20%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #2a9d8f, transparent)',
              transform: 'translateY(-50%)',
              zIndex: -1
            }} />
            <span style={{ background: 'rgba(255, 255, 255, 0.9)', padding: '0 30px' }}>
              {selecao.livro} {selecao.cap}
            </span>
          </h2>
          
          {versiculos.map((v, i) => (
            <p key={i} style={{ 
              marginBottom: '32px', 
              textAlign: 'justify',
              position: 'relative',
              paddingLeft: i % 5 === 0 ? '25px' : '0',
            }}>
              {i % 5 === 0 && (
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '4px',
                  background: 'linear-gradient(to bottom, #40c9a2, #2a9d8f)',
                  borderRadius: '2px'
                }} />
              )}
              <span style={{ 
                color: '#2a9d8f', 
                fontWeight: '900', 
                fontSize: '0.95rem', 
                marginRight: '18px', 
                display: 'inline-block',
                minWidth: '30px',
                textAlign: 'center',
                background: 'rgba(42, 157, 143, 0.1)',
                padding: '2px 6px',
                borderRadius: '4px',
                verticalAlign: 'top'
              }}>
                {i + 1}
              </span>
              <span style={{ display: 'inline-block', width: '90%' }}>
                {v}
              </span>
            </p>
          ))}
        </article>

        <footer style={{ 
          marginTop: '120px', 
          textAlign: 'center', 
          color: '#0a2926', 
          fontSize: '0.9rem', 
          letterSpacing: '6px',
          textTransform: 'uppercase',
          fontWeight: '800',
          opacity: 0.5,
          textShadow: '0 1px 2px rgba(255, 255, 255, 0.5)'
        }}>
          Nova Versão Internacional — NVI
        </footer>
      </div>

      <style>{`
        /* Estilos globais internos refinados */
        .accordion-menu, [class*="acordeon"] {
          background: rgba(168, 230, 207, 0.85) !important;
          backdrop-filter: blur(20px) !important;
          border-radius: 3rem !important;
          border: 1px solid rgba(255, 255, 255, 0.6) !important;
          box-shadow: 
            0 30px 60px rgba(10, 41, 38, 0.25),
            inset 0 1px 0 rgba(255, 255, 255, 0.8) !important;
          color: #0a2926 !important;
        }

        .accordion-item {
          color: #0a2926 !important;
          font-weight: 700 !important;
          transition: all 0.3s ease !important;
          border-bottom: 1px solid rgba(10, 41, 38, 0.1) !important;
        }

        .accordion-item:hover {
          transform: translateX(10px) !important;
          background: rgba(255, 255, 255, 0.5) !important;
        }

        select option {
          background: #a8e6cf;
          color: #0a2926;
          font-weight: 600;
        }

        select option:hover {
          background: #6ed3b8 !important;
        }

        @media (max-width: 1350px) {
          button { display: none !important; } 
        }
      `}</style>
    </div>
  );
}