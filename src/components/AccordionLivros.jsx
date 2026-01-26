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
              className={`border transition-all duration-300 rounded-lg overflow-hidden ${
                isExpanded
                  ? "border-[#D4AF37] bg-[#D4AF37]/5"
                  : temAtivo
                    ? "border-[#D4AF37]/50"
                    : "border-white/10 hover:border-white/30"
              }`}
            >
              {/* Botão do Título do Livro */}
              <button
                onClick={() => toggleLivro(livro)}
                className="w-full flex items-center justify-between p-4 text-left focus:outline-none group"
              >
                <span className={`font-serif text-lg font-bold tracking-wide transition-colors ${
                  isExpanded ? "text-[#D4AF37]" : "text-gray-200 group-hover:text-white"
                }`}>
                  {nomeExibicao}
                  <span className="ml-2 text-xs font-sans font-normal text-gray-500 bg-black/30 px-2 py-0.5 rounded-full">
                    {postsDoLivro.length}
                  </span>
                </span>

                {/* Seta indicativa */}
                <span className={`transform transition-transform duration-300 text-[#D4AF37] ${
                  isExpanded ? "rotate-180" : "rotate-0"
                }`}>
                  ▼
                </span>
              </button>

              {/* Lista de Capítulos (Abre/Fecha) */}
              <div
                className={`transition-all duration-500 ease-in-out ${
                  isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="flex flex-col divide-y divide-[#D4AF37]/10 bg-black/20">
                  {postsDoLivro.map((post) => {
                    const isAtivo = post.slug === slugAtivo;
                    return (
                      <li key={post.slug}>
                        <button
                          // AQUI ESTÁ A MUDANÇA: Usamos a nova função inteligente
                          onClick={() => handleSelecionarCapitulo(post)}
                          className={`w-full text-left py-3 px-6 text-sm transition-all duration-200 flex items-center gap-3 ${
                            isAtivo
                              ? "text-[#D4AF37] bg-[#D4AF37]/10 font-bold pl-8 border-l-2 border-[#D4AF37]"
                              : "text-gray-400 hover:text-gray-100 hover:bg-white/5 hover:pl-7"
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
