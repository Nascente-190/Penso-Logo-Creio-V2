// src/pages/TextoBiblico.jsx
// Versão v27.0 — Royal Velvet Edition (Curvas Suaves & Inversão de Contraste)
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

  // ✨ ESTILO REFINADO: Seletores com Curvas Suaves
  const estiloSelect = {
    background: '#DAF1DE',
    color: '#0B2B26',
    border: '1px solid rgba(11, 43, 38, 0.2)',
    padding: '12px 25px',
    borderRadius: '50px', // Curva total
    fontSize: '0.9rem',
    fontFamily: "'Inter', sans-serif",
    fontWeight: '600',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    cursor: 'pointer',
    outline: 'none',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease'
  };

  // ✨ ESTILO REFINADO: Botões "Pill" Arredondados
  const estiloBotaoFlutuante = {
    position: 'fixed',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: '#0B2B26', // Botão escuro para contrastar com a página clara
    border: 'none',
    color: '#D4AF37',
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    borderRadius: '100%', // Círculo perfeito
    fontSize: '1.5rem',
    zIndex: 100,
    boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
    transition: 'all 0.4s ease'
  };

  return (
    <div style={{ 
      // 💡 PÁGINA CLARA E LUMINOSA
      background: 'linear-gradient(135deg, #F0F7F2 0%, #DAF1DE 100%)', 
      minHeight: '100vh', 
      color: '#0B2B26', 
      padding: '80px 20px' 
    }}>
      
      {/* Navegação Circular */}
      <button 
        onClick={irParaAnterior} 
        style={{ ...estiloBotaoFlutuante, left: 'calc(50% - 530px)' }}
        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; e.currentTarget.style.backgroundColor = '#D4AF37'; e.currentTarget.style.color = '#0B2B26'; }}
        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; e.currentTarget.style.backgroundColor = '#0B2B26'; e.currentTarget.style.color = '#D4AF37'; }}
      >
        ‹
      </button>

      <button 
        onClick={irParaProximo} 
        style={{ ...estiloBotaoFlutuante, right: 'calc(50% - 530px)' }}
        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; e.currentTarget.style.backgroundColor = '#D4AF37'; e.currentTarget.style.color = '#0B2B26'; }}
        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; e.currentTarget.style.backgroundColor = '#0B2B26'; e.currentTarget.style.color = '#D4AF37'; }}
      >
        ›
      </button>

      <div style={{ maxWidth: '850px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h1 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: '3.8rem', 
            color: '#0B2B26', 
            marginBottom: '30px',
            fontWeight: '400',
            letterSpacing: '-1px'
          }}>
            Bíblia Sagrada
          </h1>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <select value={selecao.livro} onChange={e => handleTroca(e.target.value, 1)} style={estiloSelect}>
              {livros.map(l => <option key={l.name} value={l.name}>{l.name}</option>)}
            </select>

            <select value={selecao.cap} onChange={e => handleTroca(selecao.livro, Number(e.target.value))} style={estiloSelect}>
              {Array.from({ length: livros.find(l => l.name === selecao.livro)?.totalCapitulos || 0 }, (_, i) => (
                <option key={i+1} value={i+1}>Capítulo {i+1}</option>
              ))}
            </select>
          </div>
        </header>

        {/* 📜 O PERGAMINHO ESCURO E ARREDONDADO */}
        <article 
          ref={topoTextoRef}
          style={{ 
            lineHeight: '1.8', 
            fontSize: '1.2rem', 
            fontFamily: "'Cormorant Garamond', serif", 
            padding: '80px 70px',
            background: '#0B2B26', // Inversão: Pergaminho escuro
            color: '#DAF1DE',     // Texto claro e elegante
            borderRadius: '4rem', // Curvas generosas e suaves
            boxShadow: '0 60px 100px rgba(11, 43, 38, 0.25)',
            border: '1px solid rgba(212, 175, 55, 0.15)'
          }}
        >
          <h2 style={{ 
            textAlign: 'center', 
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            color: '#D4AF37', 
            fontSize: '2rem', 
            marginBottom: '70px', 
            fontWeight: '400'
          }}>
            {selecao.livro} {selecao.cap}
          </h2>
          
          {versiculos.map((v, i) => (
            <p key={i} style={{ 
              marginBottom: '25px', 
              opacity: 0.95,
              fontWeight: '300',
              textAlign: 'justify'
            }}>
              <span style={{ 
                color: '#D4AF37', 
                fontWeight: '600', 
                fontSize: '0.8rem', 
                marginRight: '20px', 
                fontFamily: "'Inter', sans-serif",
                fontStyle: 'normal'
              }}>
                {i + 1}
              </span>
              {v}
            </p>
          ))}
        </article>

        <footer style={{ 
          marginTop: '100px', 
          textAlign: 'center', 
          color: '#0B2B26', 
          fontSize: '0.8rem', 
          letterSpacing: '4px',
          textTransform: 'uppercase',
          fontWeight: '600',
          opacity: 0.4,
          paddingTop: '40px'
        }}>
          Nova Versão Internacional — NVI
        </footer>
      </div>

      <style>{`
        .accordion-menu, [class*="acordeon"] {
          background-color: #DAF1DE !important; 
          color: #0B2B26 !important;
          border-radius: 2rem !important;
          border: none !important;
          box-shadow: 0 40px 80px rgba(0,0,0,0.1) !important;
        }

        .accordion-item {
          color: #0B2B26 !important;
          padding: 15px 30px !important;
          font-size: 1.2rem !important;
          border-bottom: 1px solid rgba(0,0,0,0.05) !important;
        }

        .accordion-item:hover {
          background-color: rgba(11, 43, 38, 0.05) !important;
          border-radius: 1rem !important;
        }

        select option {
          background-color: #DAF1DE;
          color: #0B2B26;
        }

        @media (max-width: 1350px) {
          button { display: none !important; } 
        }
      `}</style>
    </div>
  );
}