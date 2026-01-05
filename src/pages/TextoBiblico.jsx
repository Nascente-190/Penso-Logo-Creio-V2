// src/pages/TextoBiblico.jsx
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
        setLivros(bibliaService.listarLivros(d));
        setVersiculos(bibliaService.obterCapitulo(d, 'Gênesis', 1));
      }
    });
  }, []);

  const handleTroca = (novoLivro, novoCap) => {
    setSelecao({ livro: novoLivro, cap: novoCap });
    setVersiculos(bibliaService.obterCapitulo(dados, novoLivro, novoCap));
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ backgroundColor: '#FCFAF2', minHeight: '100vh', color: '#1A1A1A', padding: '30px 20px' }}>
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        
        <header style={{ textAlign: 'center', marginBottom: '40px', borderBottom: '1px solid #D4AF37', paddingBottom: '15px' }}>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.2rem', color: '#010b0a', marginBottom: '10px' }}>
            Bíblia Sagrada
          </h1>
          
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <select 
              value={selecao.livro} 
              onChange={e => handleTroca(e.target.value, 1)}
              style={{ background: '#FFF', color: '#333', border: '1px solid #DDD', padding: '6px 10px', borderRadius: '4px', fontSize: '0.95rem' }}
            >
              {livros.map(l => <option key={l.name} value={l.name}>{l.name}</option>)}
            </select>

            <select 
              value={selecao.cap} 
              onChange={e => handleTroca(selecao.livro, Number(e.target.value))}
              style={{ background: '#FFF', color: '#333', border: '1px solid #DDD', padding: '6px 10px', borderRadius: '4px', fontSize: '0.95rem' }}
            >
              {Array.from({ length: livros.find(l => l.name === selecao.livro)?.totalCapitulos || 0 }, (_, i) => (
                <option key={i+1} value={i+1}>Capítulo {i+1}</option>
              ))}
            </select>
          </div>
        </header>

        {/* --- ÁREA DE LEITURA --- */}
        <article style={{ 
          lineHeight: '1.75', 
          fontSize: '1.00rem', // <--- [ALTERE AQUI] o tamanho da fonte (ex: 1.1rem, 1.2rem, 18px)
          fontFamily: 'Georgia, serif', 
          color: '#2D2D2D',
          textAlign: 'justify' 
        }}>
          <h2 style={{ textAlign: 'center', fontFamily: 'Cormorant Garamond, serif', color: '#010b0a', fontSize: '1.7rem', marginBottom: '30px', fontWeight: '500' }}>
            {selecao.livro} {selecao.cap}
          </h2>
          
          {versiculos.map((v, i) => (
            <p key={i} style={{ marginBottom: '16px' }}>
              <span style={{ 
                color: '#D4AF37', 
                fontWeight: '700', 
                fontSize: '0.85rem', 
                marginRight: '10px',
                fontFamily: 'Arial, sans-serif' 
              }}>
                {i + 1}
              </span>
              {v}
            </p>
          ))}
        </article>

        <footer style={{ marginTop: '60px', textAlign: 'center', color: '#999', fontSize: '0.85rem' }}>
          Nova Versão Internacional (NVI)
        </footer>
      </div>
    </div>
  );
}