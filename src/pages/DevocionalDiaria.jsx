// src/pages/DevocionalDiaria.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { loadDevocionaisBiblia } from '../utils/loadDevocionaisBiblia';
import LayoutPrincipal from '../layouts/LayoutPrincipal';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';

const MarkdownRenderer = ({ content }) => (
  <ReactMarkdown
    rehypePlugins={[rehypeRaw]}
    components={{
      p: ({ node, ...props }) => <p className="mb-6 text-gray-300 leading-relaxed font-serif text-lg" {...props} />,
      strong: ({ node, ...props }) => <strong className="font-bold text-[#D4AF37]" {...props} />,
      em: ({ node, ...props }) => <em className="italic text-gray-400" {...props} />,
      h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-[#D4AF37] mt-8 mb-4 font-serif border-b border-[#D4AF37]/30 pb-4" {...props} />,
      h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-[#D4AF37] mt-8 mb-4 font-serif" {...props} />,
      h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-[#D4AF37] mt-6 mb-3 font-serif" {...props} />,
      blockquote: ({ node, ...props }) => (
        <blockquote className="border-l-4 border-[#D4AF37] pl-6 py-2 my-8 italic text-gray-400 bg-[#D4AF37]/10 rounded-r-lg shadow-sm" {...props} />
      ),
      ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-6 space-y-3 text-gray-300" {...props} />,
      ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-6 space-y-3 text-gray-300" {...props} />,
      li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
      a: ({ node, ...props }) => <a className="text-[#D4AF37] hover:underline hover:text-[#F2C94C] transition-colors duration-300" {...props} />,
      code: ({ node, inline, ...props }) => (
        inline
          ? <code className="bg-gray-800 px-2 py-1 rounded text-sm text-[#D4AF37] font-mono" {...props} />
          : <code className="block bg-[#0a0f0d] p-6 rounded-lg my-6 overflow-x-auto border border-[#D4AF37]/20 text-gray-300 font-mono text-sm shadow-inner" {...props} />
      ),
      img: ({ node, ...props }) => (
        <div className="my-10 relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-[#D4AF37]/20 to-[#D4AF37]/0 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          <img className="rounded-lg shadow-2xl relative z-10 border border-[#D4AF37]/20 w-full object-cover max-h-[500px]" {...props} />
        </div>
      ),
      hr: ({ node, ...props }) => <hr className="my-12 border-[#D4AF37]/30" {...props} />,
    }}
  >
    {content}
  </ReactMarkdown>
);

const DevocionalDiaria = () => {
  const [posts, setPosts] = useState([]);
  const [postPrincipal, setPostPrincipal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const carregarPosts = async () => {
      try {
        const todosPosts = await loadDevocionaisBiblia();
        setPosts(todosPosts);
        const slugUrl = searchParams.get('post');
        if (slugUrl) {
          const postSelecionado = todosPosts.find(p => p.slug === slugUrl);
          if (postSelecionado) setPostPrincipal(postSelecionado);
          else { setPostPrincipal(todosPosts[0]); setSearchParams({}); }
        } else if (todosPosts.length > 0) {
          setPostPrincipal(todosPosts[0]);
        }
      } catch (error) { console.error("Erro:", error); }
      finally { setLoading(false); }
    };
    carregarPosts();
  }, [searchParams, setSearchParams]);

  const handlePostClick = (post) => {
    setPostPrincipal(post);
    setSearchParams({ post: post.slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading || !postPrincipal) return <LayoutPrincipal><div className="min-h-screen bg-[#050c0a]" /></LayoutPrincipal>;

  return (
    <LayoutPrincipal>
      <Helmet>
        <title>{postPrincipal.titulo} | Penso Logo Creio</title>
      </Helmet>

      <div className="min-h-screen bg-[#050c0a] text-gray-100 pt-28 pb-16 relative overflow-hidden font-sans">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* --- BARRA LATERAL (ESQUERDA) --- */}
            <aside className="lg:col-span-4 space-y-8 order-2 lg:order-1 lg:sticky lg:top-32">
              
              {/* Card de Arquivos */}
              <div className="bg-[#0a0f0d]/80 backdrop-blur-md rounded-3xl p-6 border border-[#D4AF37]/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                <h3 className="text-[#D4AF37] font-bold text-xl mb-6 font-serif tracking-wider border-b border-[#D4AF37]/20 pb-4">
                  <span className="mr-3 text-2xl">📜</span> ARQUIVO DE DEVOCIONAIS
                </h3>
                <ul className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <button
                        onClick={() => handlePostClick(post)}
                        className={`w-full text-left p-4 rounded-2xl transition-all duration-300 border
                          ${postPrincipal.slug === post.slug
                            ? 'bg-gradient-to-r from-[#D4AF37]/20 to-[#0a0f0d] border-[#D4AF37]' 
                            : 'bg-[#0a0f0d]/50 border-[#D4AF37]/10 hover:border-[#D4AF37]/40'
                          }
                        `}
                      >
                        <div className="flex flex-col gap-3">
                          {/* AJUSTE DE FONTE AQUI: text-base (maior) e font-black (mais grosso) */}
                          <div className={`
                            w-fit px-5 py-2 rounded-full uppercase tracking-widest font-black text-base text-white shadow-md
                            ${post.tipo === 'oracao' ? 'bg-[#4a5e4b]/90' : ''}
                            ${post.tipo === 'devocional' ? 'bg-[#2d4a45]/90' : ''}
                            ${post.tipo === 'mensagem-pastoral' ? 'bg-[#3b4d5e]/90' : ''}
                          `}>
                             {post.tipo.replace('-', ' ')}
                          </div>
                          
                          <div className="flex flex-col">
                            <span className="text-xs text-gray-400 mb-1">
                              {new Date(post.data).toLocaleDateString('pt-BR')}
                            </span>
                            <h4 className={`font-serif text-base line-clamp-2 leading-tight transition-colors
                              ${postPrincipal.slug === post.slug ? 'text-[#D4AF37] font-bold' : 'text-gray-200'}
                            `}>
                              {post.titulo}
                            </h4>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
            
            {/* --- ÁREA DE LEITURA (DIREITA) --- */}
            <main className="lg:col-span-8 order-1 lg:order-2">
              <article className="bg-[#0a0f0d]/90 backdrop-blur-xl rounded-[3rem] overflow-hidden border border-[#D4AF37]/30 shadow-2xl relative">
                <header className="relative h-[400px] lg:h-[500px] overflow-hidden rounded-t-[3rem]">
                   <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050c0a] z-10"></div>
                   <img src={postPrincipal.imagem} alt={postPrincipal.titulo} className="w-full h-full object-cover" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-14 z-20">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                       <span className={`
                          px-5 py-2 rounded-full uppercase tracking-[0.2em] font-black text-base text-white border border-white/20 shadow-xl
                          ${postPrincipal.tipo === 'oracao' ? 'bg-[#4a5e4b]/80' : ''}
                          ${postPrincipal.tipo === 'devocional' ? 'bg-[#2d4a45]/80' : ''}
                          ${postPrincipal.tipo === 'mensagem-pastoral' ? 'bg-[#3b4d5e]/80' : ''}
                        `}>
                        {postPrincipal.tipo.replace('-', ' ')}
                      </span>
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white font-serif drop-shadow-lg">{postPrincipal.titulo}</h1>
                  </div>
                </header>

                <div className="p-8 lg:p-16">
                  <div className="prose prose-lg prose-invert max-w-none">
                    <MarkdownRenderer content={postPrincipal.html} />
                  </div>
                </div>
              </article>
            </main>
          </div>
        </div>
      </div>
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.3); border-radius: 10px; }
      `}</style>
    </LayoutPrincipal>
  );
};

export default DevocionalDiaria;