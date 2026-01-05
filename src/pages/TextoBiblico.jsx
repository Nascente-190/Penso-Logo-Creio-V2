// src/pages/TextoBiblico.jsx
// Versão v23.5 — Refino Estético "Ouro sobre Marfim"
import React, { useState, useEffect } from 'react';
import { bibliaService } from '../utils/bibliaService';

export default function TextoBiblico() {
  const [dados, setDados] = useState(null);
  const [livros, setLivros] = useState([]);
  const [selecao, setSelecao] = useState({ livro: 'Gênesis', cap: 1 });
  const [versiculos, setVersiculos] = useState([]);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  // ✨ Estilo Dourado para Seletores
  const estiloSelect = {
    background: '#010b0a', // Fundo escuro para destacar o ouro
    color: '#D4AF37',      // Texto Dourado
    border: '2px solid #D4AF37',
    padding: '10px 15px',
    borderRadius: '4px',
    fontSize: '1rem',
    fontFamily: 'Cormorant Garamond, serif',
    fontWeight: 'bold',
    cursor: 'pointer',
    outline: 'none',
    boxShadow: '0 2px 10px rgba(212, 175, 55, 0.2)'
  };

  // 🏆 Estilo Premium para Botões Flutuantes
  const estiloBotaoFlutuante = {
    position: 'fixed',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: '#D4AF37', // Botão agora é sólido dourado
    border: '2px solid #B8860B',
    color: '#010b0a',          // Ícone escuro para contraste máximo
    width: '45px',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    borderRadius: '8px',
    fontSize: '2rem',
    fontWeight: 'bold',
    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    zIndex: 100,
    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
  };

  return (
    <div style={{ backgroundColor: '#FCFAF2', minHeight: '100vh', color: '#1A1A1A', padding: '30px 20px' }}>
      
      {/* Botões Flutuantes Dourados */}
      <button 
        onClick={irParaAnterior} 
        style={{ ...estiloBotaoFlutuante, left: '25px' }}
        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; e.currentTarget.style.backgroundColor = '#E8D5A8'; }}
        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; e.currentTarget.style.backgroundColor = '#D4AF37'; }}
      >
        ‹
      </button>

      <button 
        onClick={irParaProximo} 
        style={{ ...estiloBotaoFlutuante, right: '25px' }}
        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; e.currentTarget.style.backgroundColor = '#E8D5A8'; }}
        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; e.currentTarget.style.backgroundColor = '#D4AF37'; }}
      >
        ›
      </button>

      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '45px', borderBottom: '2px solid #D4AF37', paddingBottom: '20px' }}>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', color: '#010b0a', marginBottom: '20px' }}>
            Bíblia Sagrada
          </h1>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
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

        <article style={{ lineHeight: '1.8', fontSize: '1.15rem', fontFamily: 'Georgia, serif', color: '#2D2D2D', textAlign: 'justify' }}>
          <h2 style={{ textAlign: 'center', fontFamily: 'Cormorant Garamond, serif', color: '#010b0a', fontSize: '1.8rem', marginBottom: '35px', fontWeight: '500' }}>
            {selecao.livro} {selecao.cap}
          </h2>
          
          {versiculos.map((v, i) => (
            <p key={i} style={{ marginBottom: '18px' }}>
              <span style={{ color: '#D4AF37', fontWeight: 'bold', fontSize: '0.9rem', marginRight: '12px', fontFamily: 'Arial, sans-serif' }}>{i + 1}</span>
              {v}
            </p>
          ))}
        </article>

        <footer style={{ marginTop: '70px', textAlign: 'center', color: '#999', fontSize: '0.85rem', borderTop: '1px solid #D4AF3744', paddingTop: '20px' }}>
          Nova Versão Internacional (NVI)
        </footer>
      </div>

      <style>{`
        @media (max-width: 1000px) {
          button { width: 40px !important; height: 60px !important; font-size: 1.5rem !important; }
        }
        @media (max-width: 850px) {
          button { display: none !important; } 
        }
      `}</style>
    </div>
  );
}