// src/components/AccordionLivros.jsx
import React, { useState } from "react";
// MANTIDO O IMPORT ORIGINAL (usando @utils para evitar quebra)
import { nomeExibicaoLivro } from "@utils/mapearLivros.js";

/**
 * AccordionLivros - Versão com Auto-Collapse e Scroll Top
 * Melhoria UX: Ao clicar no capítulo, a lista fecha e a tela sobe.
 */
export default function AccordionLivros({ livrosAgrupados, onSelectPost, slugAtivo }) {
  // Inicializa o estado. Se houver dados, começa com o primeiro livro aberto (comportamento original)
  const [livrosExpandidos, setLivrosExpandidos] = useState(() => {
    if (livrosAgrupados && livrosAgrupados.length > 0) {
      return new Set([livrosAgrupados[0].livro]);
    }
    return new Set();
  });

  // Função para abrir/fechar livros manualmente
  const toggleLivro = (livro) => {
    const novoSet = new Set(livrosExpandidos);
    if (novoSet.has(livro)) {
      novoSet.delete(livro);
    } else {
      // Se quiser que feche os outros ao abrir um novo, descomente a linha abaixo:
      // novoSet.clear();
      novoSet.add(livro);
    }
    setLivrosExpandidos(novoSet);
  };

  // --- NOVA FUNCIONALIDADE: SELECIONAR, FECHAR E SUBIR ---
  const handleSelecionarCapitulo = (post) => {
    // 1. Carrega o conteúdo
    onSelectPost(post);

    // 2. Fecha o menu (colapsa tudo) para limpar a visão no mobile
    setLivrosExpandidos(new Set());

    // 3. Rola suavemente para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Proteção contra dados vazios
  if (!livrosAgrupados) return null;

  return (
    <div className="w-full max-w-[640px] mx-auto mb-8">
      <div className="flex flex-col gap-2">
        {livrosAgrupados.map(({ livro, posts }) => {
          const isExpanded = livrosExpandidos.has(livro);
          const nomeExibicao = nomeExibicaoLivro(livro);
          const postsDoLivro = posts || [];
          const temAtivo = postsDoLivro.some(p => p.slug === slugAtivo);

          return (
            <div
              key={livro}
              className={`border transition-all duration-300 rounded-lg overflow-hidden mb-2 shadow-lg ${isExpanded
                  ? "border-[#D4AF37] bg-[#161b22]" // Fundo escuro opaco quando aberto
                  : temAtivo
                    ? "border-[#D4AF37]/50 bg-[#0d1117]" // Fundo escuro quando tem ativo
                    : "border-gray-700 bg-[#0d1117] hover:border-gray-500" // Fundo escuro padrão
                }`}
            >
              {/* Botão do Título do Livro */}
              <button
                onClick={() => toggleLivro(livro)}
                className="w-full flex items-center justify-between p-4 text-left focus:outline-none group bg-transparent"
              >
                <span className={`font-serif text-lg font-bold tracking-wide transition-colors ${isExpanded ? "text-[#D4AF37]" : "text-gray-200 group-hover:text-white"
                  }`}>
                  {nomeExibicao}
                  <span className={`ml-2 text-xs font-sans font-normal px-2 py-0.5 rounded-full ${isExpanded ? "text-black bg-[#D4AF37]" : "text-gray-300 bg-gray-800"
                    }`}>
                    {postsDoLivro.length}
                  </span>
                </span>

                {/* Seta indicativa */}
                <span className={`transform transition-transform duration-300 ${isExpanded ? "rotate-180 text-[#D4AF37]" : "rotate-0 text-gray-500 group-hover:text-white"
                  }`}>
                  ▼
                </span>
              </button>

              {/* Lista de Capítulos (Abre/Fecha) */}
              <div
                className={`transition-all duration-500 ease-in-out ${isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                  }`}
              >
                <ul className="flex flex-col divide-y divide-gray-800 bg-[#050505]">
                  {postsDoLivro.map((post) => {
                    const isAtivo = post.slug === slugAtivo;
                    return (
                      <li key={post.slug}>
                        <button
                          // AQUI ESTÁ A MUDANÇA: Usamos a nova função inteligente
                          onClick={() => handleSelecionarCapitulo(post)}
                          className={`w-full text-left py-3 px-6 text-sm transition-all duration-200 flex items-center gap-3 border-l-4 ${isAtivo
                              ? "text-[#D4AF37] bg-yellow-900/20 font-bold border-[#D4AF37]"
                              : "text-gray-300 hover:text-white hover:bg-gray-900 border-transparent hover:border-gray-600"
                            }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isAtivo ? "bg-[#D4AF37]" : "bg-gray-600"}`}></span>
                          <span>{post.titulo || `Capítulo ${post.capitulo}`}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
