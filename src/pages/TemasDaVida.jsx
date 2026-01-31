// src/pages/TemasDaVida.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import CarrosselTags from "@components/CarrosselTags.jsx";
// import AccordionLivros from "@components/AccordionLivros.jsx"; // Obsoleto para esta página
import ListaResultadosTemas from "@components/ListaResultadosTemas.jsx";
import { loadBibleByTag } from "@utils/loadBibleByTag.js";
import { extrairLivroDoPath, testamentoDoLivro } from "@utils/mapearLivros.js";
import { useLanguage } from "../hooks/useLanguage.js";

import "@components/editorial/editorial-swap.css";

// LISTA FIXA DE TAGS (20)
const TAGS = [
  "amor",
  "ansiedade",
  "batalha",
  "depressao",
  "desemprego",
  "dividas",
  "doenca-morte",
  "duvida",
  "esperanca",
  "frustracao",
  "futuro",
  "insonia",
  "luto",
  "medo",
  "mudanca",
  "perdao",
  "separacao",
  "solidao",
  "sonho",
  "vicio",
];

// MAPA DE TRADUÇÃO DAS TAGS (Duplicado de CarrosselTags para independência)
const TAG_TRANSLATIONS = {
  amor: "Love",
  ansiedade: "Anxiety",
  batalha: "Battle",
  depressao: "Depression",
  desemprego: "Unemployment",
  dividas: "Debts",
  "doenca-morte": "Sickness & Death",
  duvida: "Doubt",
  esperanca: "Hope",
  frustracao: "Frustration",
  futuro: "Future",
  insonia: "Insomnia",
  luto: "Grief",
  medo: "Fear",
  mudanca: "Change",
  perdao: "Forgiveness",
  separacao: "Separation",
  solidao: "Loneliness",
  sonho: "Dream",
  vicio: "Addiction"
};

export default function TemasDaVida() {
  const { tag } = useParams();
  const navigate = useNavigate();

  const [posts, setPosts] = useState({ devocional: [], oracao: [] });
  const [loading, setLoading] = useState(false);
  const [tipoSelecionado, setTipoSelecionado] = useState("devocional");
  const [testamentoSelecionado, setTestamentoSelecionado] = useState("todos"); // "todos", "AT", "NT"

  // 🌍 STATE GLOBAL DE IDIOMA
  const { language: idioma, toggleLanguage } = useLanguage();

  // 📝 DICIONÁRIO DE TRADUÇÃO

  // 📝 DICIONÁRIO DE TRADUÇÃO
  const t = {
    pt: {
      selectTag: "Selecione uma tag acima para começar",
      contentTitle: "Conteúdos bíblicos sobre este tema",
      devotional: "Devocional",
      prayer: "Oração",
      loading: "Carregando conteúdos...",
      emptyType: (tipo) => `Ainda não há ${tipo}s marcados com esta tag.`,
      all: "Todos",
      oldTestament: "Antigo Testamento",
      newTestament: "Novo Testamento",
      emptyFilter: (tipo, testamento) => `Ainda não há ${tipo}s marcados com esta tag no ${testamento === "AT" ? "Antigo" : "Novo"} Testamento.`,
      toggleLabel: "English"
    },
    en: {
      selectTag: "Select a tag above to start",
      contentTitle: "Biblical content on this topic",
      devotional: "Devotional",
      prayer: "Prayer",
      loading: "Loading content...",
      emptyType: (tipo) => `There are no ${tipo === 'devocional' ? 'devotionals' : 'prayers'} tagged with this tag yet.`,
      all: "All",
      oldTestament: "Old Testament",
      newTestament: "New Testament",
      emptyFilter: (tipo, testamento) => `There are no ${tipo === 'devocional' ? 'devotionals' : 'prayers'} tagged with this tag in the ${testamento === "AT" ? "Old" : "New"} Testament.`,
      toggleLabel: "Português"
    }
  };

  const text = t[idioma];

  useEffect(() => {
    if (!tag) return;

    async function carregar() {
      setLoading(true);

      try {
        const resultado = await loadBibleByTag(tag);

        const devocionais = Array.isArray(resultado?.devocional)
          ? resultado.devocional
          : [];
        const oracoes = Array.isArray(resultado?.oracao)
          ? resultado.oracao
          : [];

        setPosts({ devocional: devocionais, oracao: oracoes });
      } catch (err) {
        console.error("❌ Erro ao carregar posts por tag:", err);
        setPosts({ devocional: [], oracao: [] });
      } finally {
        setLoading(false);
      }
    }

    carregar();
    window.scrollTo(0, 0);
  }, [tag]);

  const handleSelectTag = (t) => {
    navigate(`/temas-da-vida/${t}`);
  };

  const handleSelectPost = (post) => {
    // Usa caminho absoluto para evitar erro de 404 no botão Voltar
    const pathVoltar = tag ? `/temas-da-vida/${tag}` : '/temas-da-vida';
    navigate(`/artigo/${post.slug}`, { state: { from: pathVoltar } });
  };

  // Agrupar posts por livro (Ainda usado para ordenação, mas vamos "achatar" para a lista)
  const listaProcessada = useMemo(() => {
    const lista = Array.isArray(posts[tipoSelecionado]) ? posts[tipoSelecionado] : [];

    // 1. Filtrar por testamento
    const listaFiltrada = lista.filter(post => {
      if (testamentoSelecionado === "todos") return true;
      const livroSlug = (post.livro || "").toLowerCase();
      const testamento = testamentoDoLivro(livroSlug);
      return testamento === testamentoSelecionado;
    });

    // 2. Ordenação Primária: Livro (Alfabetico) -> Capítulo (Numérico)
    // Se quiser misturar tudo, basta remover o sort de livros. 
    // Aqui mantemos agrupado visualmente pela ordem alfabética dos livros.
    return listaFiltrada.sort((a, b) => {
      const livroA = (a.livro || "").toLowerCase();
      const livroB = (b.livro || "").toLowerCase();

      // Compara livros
      if (livroA !== livroB) return livroA.localeCompare(livroB);

      // Se livros iguais, compara capítulos
      return parseInt(a.capitulo || 0) - parseInt(b.capitulo || 0);
    });
  }, [posts, tipoSelecionado, testamentoSelecionado]);

  // Verificar se tem conteúdo no tipo atual (antes do filtro de testamento)
  const temConteudo = posts[tipoSelecionado]?.length > 0;

  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#010b0a",
        paddingBottom: "4rem",
        position: "relative" // Necessário para o botão fixed/absolute funcionar bem no contexto
      }}
    >
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL (Top Right) */}
      <button
        onClick={toggleLanguage}
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '50px',
          padding: '8px 16px',
          color: '#D4AF37',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: "'Playfair Display', serif",
          fontWeight: 'bold',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          transition: 'all 0.3s ease'
        }}
        title="Switch Language"
      >
        <span style={{ fontSize: '1.2rem' }}>{idioma === 'pt' ? '🇺🇸' : '🇧🇷'}</span>
        <span>{text.toggleLabel}</span>
      </button>

      {/* CARROSSEL */}
      <CarrosselTags tags={TAGS} onSelectTag={handleSelectTag} />

      {/* RESPIRO */}
      <div style={{ height: "3rem" }} />

      {/* MODO 1: Sem tag - apenas mensagem */}
      {!tag && (
        <div
          style={{
            textAlign: "center",
            paddingTop: "4rem",
            color: "#D4AF37",
            fontSize: "1.2rem",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {text.selectTag}
        </div>
      )}

      {/* MODO 2: Com tag - mostrar conteúdo */}
      {tag && (
        <section
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 2rem",
          }}
        >
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "2.5rem",
              color: "#D4AF37",
              textAlign: "center",
              marginBottom: "1rem",
              textTransform: 'capitalize'
            }}
          >
            {/* Tag name translation logic */}
            {(idioma === 'en' && TAG_TRANSLATIONS[tag])
              ? TAG_TRANSLATIONS[tag]
              : tag.charAt(0).toUpperCase() + tag.slice(1).replace(/-/g, ' ')}
          </h1>
          <p
            style={{
              textAlign: "center",
              color: "#EDEDED",
              fontSize: "1.1rem",
              marginBottom: "3rem",
            }}
          >
            {text.contentTitle}
          </p>

          {/* NÍVEL 1: DEVOCIONAL | ORAÇÃO */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "2rem",
              marginBottom: "2rem",
            }}
          >
            <button
              onClick={() => setTipoSelecionado("devocional")}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                color: tipoSelecionado === "devocional" ? "#D4AF37" : "#718096",
                background: "none",
                border: "none",
                borderBottom:
                  tipoSelecionado === "devocional"
                    ? "2px solid #D4AF37"
                    : "2px solid transparent",
                padding: "0.5rem 1rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {text.devotional}
            </button>

            <button
              onClick={() => setTipoSelecionado("oracao")}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                color: tipoSelecionado === "oracao" ? "#D4AF37" : "#718096",
                background: "none",
                border: "none",
                borderBottom:
                  tipoSelecionado === "oracao"
                    ? "2px solid #D4AF37"
                    : "2px solid transparent",
                padding: "0.5rem 1rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {text.prayer}
            </button>
          </div>

          {/* LOADING */}
          {loading && (
            <div
              style={{
                textAlign: "center",
                color: "#EDEDED",
                padding: "3rem",
              }}
            >
              {text.loading}
            </div>
          )}

          {/* VAZIO TOTAL (sem nenhum post do tipo) */}
          {!loading && !temConteudo && (
            <div
              style={{
                textAlign: "center",
                color: "#718096",
                padding: "3rem",
                fontSize: "1.1rem",
              }}
            >
              {text.emptyType(tipoSelecionado)}
            </div>
          )}

          {/* NÍVEL 2: FILTRO DE TESTAMENTO + NOVA LISTA */}
          {!loading && temConteudo && (
            <>
              {/* FILTRO DE TESTAMENTO (Design Mantido) */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  marginBottom: "3rem",
                  marginTop: "1.5rem"
                }}
              >
                <button
                  onClick={() => setTestamentoSelecionado("todos")}
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "0.95rem",
                    color: testamentoSelecionado === "todos" ? "#1A202C" : "#D4AF37",
                    background: testamentoSelecionado === "todos"
                      ? "linear-gradient(90deg, #d4af37, #f6e27a)"
                      : "transparent",
                    border: "1px solid rgba(212, 175, 55, 0.5)",
                    borderRadius: "999px",
                    padding: "0.5rem 1.5rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  {text.all}
                </button>

                <button
                  onClick={() => setTestamentoSelecionado("AT")}
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "0.95rem",
                    color: testamentoSelecionado === "AT" ? "#1A202C" : "#D4AF37",
                    background: testamentoSelecionado === "AT"
                      ? "linear-gradient(90deg, #d4af37, #f6e27a)"
                      : "transparent",
                    border: "1px solid rgba(212, 175, 55, 0.5)",
                    borderRadius: "999px",
                    padding: "0.5rem 1.5rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  {text.oldTestament}
                </button>

                <button
                  onClick={() => setTestamentoSelecionado("NT")}
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "0.95rem",
                    color: testamentoSelecionado === "NT" ? "#1A202C" : "#D4AF37",
                    background: testamentoSelecionado === "NT"
                      ? "linear-gradient(90deg, #d4af37, #f6e27a)"
                      : "transparent",
                    border: "1px solid rgba(212, 175, 55, 0.5)",
                    borderRadius: "999px",
                    padding: "0.5rem 1.5rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  {text.newTestament}
                </button>
              </div>

              {/* VAZIO APÓS FILTRO DE TESTAMENTO */}
              {listaProcessada.length === 0 && (
                <div
                  style={{
                    textAlign: "center",
                    color: "#718096",
                    padding: "2rem",
                    fontSize: "1rem",
                  }}
                >
                  {text.emptyFilter(tipoSelecionado, testamentoSelecionado)}
                </div>
              )}

              {/* NOVA LISTA PREMIUM DE RESULTADOS */}
              {listaProcessada.length > 0 && (
                <ListaResultadosTemas
                  posts={listaProcessada}
                  onSelectPost={handleSelectPost}
                />
              )}
            </>
          )}
        </section>
      )}
    </main>
  );
}