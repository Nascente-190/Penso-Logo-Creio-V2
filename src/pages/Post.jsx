// src/pages/Post.jsx
// Versão v32.5 — Fix: Botão sempre volta para Home

import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import DOMPurify from "dompurify";
import { useLanguage } from "../hooks/useLanguage.js";
import "../styles/post-page.css";

import { Helmet } from "react-helmet-async";
import { markdownToHtml } from "../utils/markdownProcessor.js";
import Loading from "../components/Loading";
import ShareBar from "../components/ShareBar";

// Loader-local LAZY para performance
async function carregarLoaderLocal() {
  const { loadSinglePost } = await import("../utils/loadSinglePost.js");
  return loadSinglePost;
}

export default function Post() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { language: idioma, toggleLanguage } = useLanguage();

  const handleVoltar = () => {
    // Se veio de alguma página específica (Homilia, Estudos), volta para ela.
    // Se não (acesso direto), vai para a Home.
    if (location.state && location.state.from) {
      navigate(location.state.from);
    } else {
      navigate("/");
    }
  };

  const [post, setPost] = useState(null);
  const [estado, setEstado] = useState("carregando");

  // Garante que a página inicie no topo
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      setEstado("carregando");
      setPost(null);

      // 1) CONTEÚDO LOCAL (MD Files)
      try {
        const loadSinglePost = await carregarLoaderLocal();
        const local = await loadSinglePost(slug);
        if (ativo && local) {
          setPost(local);
          setEstado("ok");
          return;
        }
      } catch (err) {
        console.error("Erro ao carregar post local:", err);
      }

      // 2) CONTEÚDO FIREBASE (Backup/Nuvem)
      try {
        // 🛡️ FATO: Importação DINÂMICA para evitar crash se o bloqueador de anúncios vetar o script do Firebase no iníco
        const { getFirebaseDB } = await import("../firebase/config");
        const { doc, getDoc } = await import("firebase/firestore");

        const db = await getFirebaseDB();
        const ref = doc(db, "publicacoes", slug);
        const snap = await getDoc(ref);

        if (ativo && snap.exists()) {
          const data = snap.data();
          const fullHtml = data.texto ? markdownToHtml(data.texto) : "";
          setPost({
            ...data,
            titulo: data.titulo || "(sem título)",
            fullContent: fullHtml,
          });
          setEstado("ok");
          return;
        }
      } catch (err) {
        console.error("Erro Firebase:", err);
        // Detecção de bloqueio (Edge/Safari/AdBlock)
        const msg = String(err.message || "").toLowerCase();
        // Se falhar no import dinâmico ou na conexão
        if (msg.includes("transport errored") || msg.includes("offline") || msg.includes("unavailable") || msg.includes("failed to fetch") || msg.includes("module")) {
          if (ativo) setEstado("bloqueado-rede");
          return;
        }
      }

      if (ativo) setEstado("nao-encontrado");
    }

    carregar();
    return () => { ativo = false; };
  }, [slug]);

  // 🛡️ FATO: Remove H1 redundante do corpo para não repetir o título da página
  const removerH1Duplicado = (html) => {
    if (!html) return html;
    const regex = /<h1[^>]*>.*?<\/h1>/i;
    return html.replace(regex, '');
  };

  // 📝 DICIONÁRIO DE TRADUÇÃO
  const t = {
    pt: {
      back: "← Voltar",
      connectionBlocked: "Conexão Bloqueada",
      browserBlocked: "O navegador impediu a conexão com nosso banco de dados.",
      suggestion: "Sugestão: Desative o bloqueador de rastreamento ou use o Chrome.",
      retry: "Tentar Novamente",
      notFound: "Postagem não encontrada.",
      untitled: "(sem título)"
    },
    en: {
      back: "← Back",
      connectionBlocked: "Connection Blocked",
      browserBlocked: "The browser blocked the connection to our database.",
      suggestion: "Suggestion: Disable tracking blockers or use Chrome.",
      retry: "Try Again",
      notFound: "Post not found.",
      untitled: "(untitled)"
    }
  };

  const text = t[idioma];

  if (estado === "carregando") return <Loading />;

  // Tratamento de Erros Específicos
  if (estado === "bloqueado-rede") {
    return (
      <div className="no-post" style={{ textAlign: 'center', padding: '2rem' }}>
        <h2 style={{ color: '#D4AF37', marginBottom: '1rem' }}>{text.connectionBlocked}</h2>
        <p>{text.browserBlocked}</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>{text.suggestion}</p>
        <br />
        <button onClick={() => window.location.reload()} className="btn-back-library">
          {text.retry}
        </button>
      </div>
    );
  }

  if (estado === "nao-encontrado") return <div className="no-post">{text.notFound}</div>;

  // ✨ FATO: Formatação do Tipo de Conteúdo (Kebab-case para Title Case)
  // Tentativa de tradução básica de tipos conhecidos
  const translateType = (type) => {
    if (!type) return null;
    if (idioma === 'en') {
      const map = { 'devocional': 'Devotional', 'oracao': 'Prayer', 'estudo': 'Study', 'mensagem': 'Message' };
      // Tenta mapear lowercase, se não rolar, devolve original
      const lower = type.toLowerCase();
      // Se o tipo original já for "Devocional", lower é "devocional", map["devocional"] = "Devotional"
      // Se for "mensagem-pastoral", precisamos tratar
      if (lower.includes('mensagem')) return 'Message';
      return map[lower] || type;
    }
    return type;
  }

  const tipoOriginal = post.tipo
    ? post.tipo.split('-').map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1)).join(' ')
    : null;

  const tipoFormatado = translateType(tipoOriginal);

  const imagemHero = post.imageUrl || post.imagem || null;

  // LOGICA DE CONTEÚDO BILINGUE
  // Se idioma é EN, tenta pegar texto_en ou html_en. Se não tiver, cai no padrão (PT).
  let rawContent = post.fullContent || post.html || "";
  let tituloExibicao = post.titulo;

  if (idioma === 'en') {
    if (post.texto_en) rawContent = markdownToHtml(post.texto_en);
    else if (post.html_en) rawContent = post.html_en;

    if (post.titulo_en) tituloExibicao = post.titulo_en;
  }

  const semH1 = removerH1Duplicado(rawContent);
  const conteudoProcessado = idioma === 'en'
    ? semH1.replace(/<h2[^>]*>.*?<\/h2>/i, `<h2 style="margin-bottom:2rem"><em><strong>${tituloExibicao}</strong></em></h2>`)
    : semH1;
  const conteudoFinal = conteudoProcessado ? DOMPurify.sanitize(conteudoProcessado) : "";

  // 📖 FUNÇÃO: Tradução de Livros Bíblicos
  const translateBook = (book) => {
    if (!book) return "";
    if (idioma !== 'en') return book; // Se PT, retorna original (capitalizado abaixo)

    const map = {
      'gênesis': 'Genesis', 'genesis': 'Genesis',
      'êxodo': 'Exodus', 'exodo': 'Exodus',
      'levítico': 'Leviticus', 'levitico': 'Leviticus',
      'números': 'Numbers', 'numeros': 'Numbers',
      'deuteronômio': 'Deuteronomy', 'deuteronomio': 'Deuteronomy',
      'josué': 'Joshua', 'josue': 'Joshua',
      'juízes': 'Judges', 'juizes': 'Judges',
      'rute': 'Ruth',
      '1 samuel': '1 Samuel', '2 samuel': '2 Samuel', '1samuel': '1 Samuel', '2samuel': '2 Samuel',
      '1 reis': '1 Kings', '2 reis': '2 Kings', '1reis': '1 Kings', '2reis': '2 Kings',
      '1 crônicas': '1 Chronicles', '1 cronicas': '1 Chronicles', '1cronicas': '1 Chronicles',
      '2 crônicas': '2 Chronicles', '2 cronicas': '2 Chronicles', '2cronicas': '2 Chronicles',
      'esdras': 'Ezra', 'neemias': 'Nehemiah', 'ester': 'Esther',
      'jó': 'Job', 'jo': 'Job',
      'salmos': 'Psalms', 'salmo': 'Psalm',
      'provérbios': 'Proverbs', 'proverbios': 'Proverbs',
      'eclesiastes': 'Ecclesiastes',
      'cantares': 'Song of Solomon',
      'isaías': 'Isaiah', 'isaias': 'Isaiah',
      'jeremias': 'Jeremiah', 'lamentações': 'Lamentations', 'lamentacoes': 'Lamentations',
      'ezequiel': 'Ezekiel', 'daniel': 'Daniel',
      'oseias': 'Hosea', 'joel': 'Joel', 'amós': 'Amos', 'amos': 'Amos',
      'obadias': 'Obadiah', 'jonas': 'Jonah', 'miqueias': 'Micah',
      'naum': 'Nahum', 'habacuque': 'Habakkuk',
      'sofonias': 'Zephaniah', 'ageu': 'Haggai',
      'zacarias': 'Zechariah', 'malaquias': 'Malachi',
      'mateus': 'Matthew', 'marcos': 'Mark', 'lucas': 'Luke', 'joão': 'John', 'joao': 'John',
      'atos': 'Acts', 'romanos': 'Romans',
      '1 coríntios': '1 Corinthians', '1 corintios': '1 Corinthians', '1corintios': '1 Corinthians',
      '2 coríntios': '2 Corinthians', '2 corintios': '2 Corinthians', '2corintios': '2 Corinthians',
      'gálatas': 'Galatians', 'galatas': 'Galatians',
      'efésios': 'Ephesians', 'efesios': 'Ephesians',
      'filipenses': 'Philippians', 'colossenses': 'Colossians',
      '1 tessalonicenses': '1 Thessalonians', '2 tessalonicenses': '2 Thessalonians',
      '1tessalonicenses': '1 Thessalonians', '2tessalonicenses': '2 Thessalonians',
      '1 timóteo': '1 Timothy', '1 timoteo': '1 Timothy', '1timoteo': '1 Timothy',
      '2 timóteo': '2 Timothy', '2 timoteo': '2 Timothy', '2timoteo': '2 Timothy',
      'tito': 'Titus', 'filemom': 'Philemon', 'hebreus': 'Hebrews',
      'tiago': 'James',
      '1 pedro': '1 Peter', '2 pedro': '2 Peter', '1pedro': '1 Peter', '2pedro': '2 Peter',
      '1 joão': '1 John', '1 joao': '1 John', '1joao': '1 John',
      '2 joão': '2 John', '2 joao': '2 John', '2joao': '2 John',
      '3 joão': '3 John', '3 joao': '3 John', '3joao': '3 John',
      'judas': 'Jude',
      'apocalipse': 'Revelation'
    };

    return map[book.toLowerCase()] || book;
  };

  // 📖 FATO: Formatação do Endereço Bíblico (Ex: Genesis 09)
  const rawBook = post.livro ? post.livro.charAt(0).toUpperCase() + post.livro.slice(1) : "";
  // Se estiver em inglês, tenta traduzir o nome do livro
  const bookDisplay = idioma === 'en' ? translateBook(rawBook) : rawBook;

  const enderecoBiblico = bookDisplay && post.capitulo ? `${bookDisplay} ${post.capitulo}` : "";

  const tituloSEO = enderecoBiblico
    ? `${tituloExibicao} — ${enderecoBiblico} | Penso Logo Creio`
    : `${tituloExibicao} | Penso Logo Creio`;

  const descricaoSEO = `${tipoFormatado ? tipoFormatado + " — " : ""}${enderecoBiblico ? enderecoBiblico + ". " : ""}Penso Logo Creio — Teologia Reformada, Devocionais e Estudos Bíblicos.`;

  return (
    <main className="post-page-main">
      <Helmet>
        <title>{tituloSEO}</title>
        <meta name="description" content={descricaoSEO} />
      </Helmet>
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL REMOVIDO DAQUI - AGORA NO NAVBAR */}

      {/* === CABEÇALHO HERO - Imagem Inteira (Contain) === */}
      <section className="post-header-section-bg">
        {imagemHero && (
          <div className="post-hero-container">
            <img src={imagemHero} alt={tituloExibicao} className="post-hero-image" />
            <div className="post-hero-overlay"></div>
          </div>
        )}

        <div className="post-header-content">
          {/* ✨ METADADOS (Movido para o topo conforme pedido: TIPO • TEMPO) */}
          <div className="post-meta-data" style={{
            color: '#D4AF37',
            fontSize: '0.85rem',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom: '10px'
          }}>
            {tipoFormatado && <>{tipoFormatado} • </>}
            {idioma === 'en' ? post.readTime.replace(/min de leitura/i, 'min read') : post.readTime}
          </div>

          {/* 📖 ENDEREÇO BÍBLICO (Dourado e Itálico conforme v32.0) */}
          {enderecoBiblico && (
            <h2 className="post-biblical-address">
              {enderecoBiblico}
            </h2>
          )}
          <h1 className="post-title-main">{tituloExibicao}</h1>
          <p className="post-date-display" style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '5px' }}>{post.data}</p>
        </div>
      </section>

      {/* === CORPO (PERGAMINHO) === */}
      <article className="post-body-wrapper">
        <div className="post-parchment-background">
          <div
            className="post-content-prose"
            dangerouslySetInnerHTML={{ __html: conteudoFinal }}
          />
        </div>

        {/* ✨ NAVEGAÇÃO INTELIGENTE - VOLTA PARA A PÁGINA ANTERIOR */}
        <div className="post-navigation-back" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>

          <ShareBar
            title={post.titulo}
            url={window.location.href} // Opcional, o componente pega automatico, mas bom garantir
          />

          <button onClick={handleVoltar} className="btn-back-library">
            {text.back}
          </button>
        </div>
      </article>
    </main>
  );
}