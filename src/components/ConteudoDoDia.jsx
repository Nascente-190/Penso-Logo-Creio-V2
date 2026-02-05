// src/components/ConteudoDoDia.jsx
import React, { useEffect, useState } from "react";
import { loadBiblePosts } from "../utils/loadBiblePosts.js";
// import PostWrapper from "./PostWrapper.jsx";
import ArtigoBiblico from "./ArtigoBiblico.jsx";

/**
 * ConteudoDoDia
 *
 * Props:
 * - tipo: string (ex.: "mensagem-pastoral", "pregacao-tecnica", "estudo-tematico",
 * "terminologias-chave", "temas-controversos", "devocional", "oracao")
 * - titulo: string opcional para o cabeçalho
 * - livro: string (nome do livro bíblico, ex.: "Romanos")
 * - capitulo: number | string (número do capítulo)
 * - render: função opcional (post) => JSX
 */

import { useLanguage } from "../hooks/useLanguage.js";
import { markdownToHtml } from "../utils/markdownProcessor.js";

export default function ConteudoDoDia({
  tipo,
  titulo,
  livro,
  capitulo,
  render,
  onVoltar,
}) {
  const { language: idioma } = useLanguage();
  const [post, setPost] = useState(null);
  const [estado, setEstado] = useState("idle"); // idle | carregando | ok | vazio | erro

  // log simples para garantir que o componente está montando
  console.log("MONTANDO ConteudoDoDia", { tipo, livro, capitulo });

  useEffect(() => {
    if (!livro || !capitulo) {
      setPost(null);
      setEstado("vazio");
      return;
    }

    let cancelado = false;

    async function carregar() {
      try {
        setEstado("carregando");

        const capNum =
          typeof capitulo === "string" ? parseInt(capitulo, 10) : capitulo;

        const posts = await loadBiblePosts(livro, capNum);

        // LOG DE DIAGNÓSTICO
        console.log("DEBUG ConteudoDoDia:", {
          livro,
          capitulo: capNum,
          tipo,
          totalPosts: posts.length,
          tipos: posts.map((p) => p.tipo),
          slugs: posts.map((p) => p.slug),
        });

        if (cancelado) return;

        const encontrado = posts.find(
          (p) =>
            String(p.tipo).toLowerCase() === String(tipo).toLowerCase()
        );

        if (!encontrado) {
          setPost(null);
          setEstado("vazio");
        } else {
          setPost(encontrado);
          setEstado("ok");
        }
      } catch (err) {
        console.error("Erro ao carregar ConteudoDoDia:", err);
        if (!cancelado) {
          setPost(null);
          setEstado("erro");
        }
      }
    }

    carregar();

    return () => {
      cancelado = true;
    };
  }, [livro, capitulo, tipo]);

  // estados de feedback
  if (estado === "carregando") {
    const loadingText = idioma === 'pt' ? "Carregando conteúdo..." : "Loading content...";
    return (
      <div className="min-h-[200px] flex items-center justify-center text-sm text-[#D4AF37]/80">
        {loadingText}
      </div>
    );
  }

  if (estado === "erro") {
    const errorText = idioma === 'pt' ? "Ocorreu um erro ao carregar este conteúdo." : "An error occurred while loading this content.";
    return (
      <div className="min-h-[200px] flex items-center justify-center text-sm text-red-400/80 border border-red-500/30 rounded-lg px-6 py-4">
        {errorText}
      </div>
    );
  }

  if (!post || estado === "vazio") {
    const emptyTitle = idioma === 'pt' ? "Conteúdo Indisponível" : "Content Unavailable";
    const emptyMsg = idioma === 'pt'
      ? "Este conteúdo não pôde ser carregado. Pode ser uma falha de conexão ou o material ainda não foi publicado."
      : "This content could not be loaded. It may be a connection issue or the material has not been published yet.";

    return (
      <div className="min-h-[200px] flex flex-col items-center justify-center border border-[#D4AF37]/20 rounded-xl px-6 py-8 text-center text-[#EDEDED]/80 bg-black/20 backdrop-blur-sm">
        <h3 className="font-['Playfair_Display'] text-xl mb-2 text-[#D4AF37]">
          {emptyTitle}
        </h3>
        <p className="text-sm opacity-80 max-w-sm">
          {emptyMsg}
        </p>
      </div>
    );
  }

  // renderização customizada
  if (typeof render === "function") {
    return render(post);
  }

  /**
   * ✅ FATO: Fluxo de dados corrigido e atualizado v32.4. 
   * Agora passa explicitamente os metadados (data e readTime) extraídos do post local ou Firebase.
   */
  // Lógica de Título Bilíngue para o card
  let tituloFinal = titulo || post.titulo;

  // Só aplica título do post traduzido se NÃO houver um título forçado via prop
  if (!titulo && idioma === 'en' && post.titulo_en) {
    tituloFinal = post.titulo_en;
  }

  // 🛡️ LÓGICA DE CONTEÚDO BILÍNGUE (Novo)
  let conteudoFinal = post.html;
  if (idioma === 'en' && post.texto_en) {
    conteudoFinal = markdownToHtml(post.texto_en);
  }

  return (
    <ArtigoBiblico
      tipo={post.tipo}
      data={post.data}
      readTime={post.readTime}
      titulo={tituloFinal}
      livro={post.livro}
      capitulo={post.capitulo}
      imagemHero={post.imageUrl || post.imagem || null}
      conteudoHtml={conteudoFinal || post.html}
      onVoltar={onVoltar}
    />
  );
}