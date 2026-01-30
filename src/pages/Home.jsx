// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import ReflexaoDiaria from "../components/ReflexaoDiaria.jsx";
import { ArticleCard } from "../components/ArticleCard.jsx";
import { useLanguage } from "../hooks/useLanguage.js";

export default function Home() {
  const { language: idioma, toggleLanguage } = useLanguage();
  const fundoHero = "/assets/Mockup da Homepage.webp";
  const [rawData, setRawData] = useState([]); // Dados brutos do JSON (Cache)
  const [postsHome, setPostsHome] = useState([]); // Dados processados para a UI
  const [estado, setEstado] = useState("carregando");

  // EF 1: Carregamento Único dos Dados (Mount)
  useEffect(() => {
    let montado = true;

    async function loadData() {
      try {
        const response = await fetch("/data/biblia-posts.json");
        if (!response.ok) throw new Error("Falha na rede");
        const json = await response.json();
        if (montado) {
          setRawData(json);
          setEstado("processando"); // Estado intermediário
        }
      } catch (err) {
        console.error("Home: Erro ao carregar dados.", err);
        if (montado) setEstado("erro");
      }
    }

    loadData();
    return () => { montado = false; };
  }, []); // Array vazio = roda apenas uma vez

  // EF 2: Processamento e Tradução (Reativo ao Idioma e aos Dados)
  useEffect(() => {
    if (rawData.length === 0) return;

    // Fato: Valida conteúdo real ignorando cabeçalhos vazios
    function temMarkdownReal(html) {
      if (!html) return false;
      return html.replace(/<[^>]*>/g, "").trim().length > 50;
    }

    // Fato: Gera uma semente determinística que muda apenas às 01:00 AM
    function obterSementeDiaria(totalCapitulos) {
      const agora = new Date();
      const pivot = new Date(agora);
      if (agora.getHours() < 1) pivot.setDate(pivot.getDate() - 1);

      const seed = pivot.getFullYear() * 10000 + (pivot.getMonth() + 1) * 100 + pivot.getDate();
      let x = Math.sin(seed) * 10000;
      return Math.floor((x - Math.floor(x)) * totalCapitulos);
    }

    // 1. Agrupar por Livro + Capítulo
    const grupos = rawData.reduce((acc, post) => {
      const chave = `${post.livro}-${post.capitulo}`;
      if (!acc[chave]) acc[chave] = [];
      acc[chave].push(post);
      return acc;
    }, {});

    // 2. Filtro de Tríade Obrigatória e Conteúdo Real
    const unidadesValidas = Object.values(grupos).filter(g => {
      const tipos = ["devocional", "mensagem-pastoral", "oracao"];
      const temOs3 = tipos.every(t => g.some(p => p.tipo === t));
      const temTexto = g.every(p => temMarkdownReal(p.html || p.conteudoHtml));
      return temOs3 && temTexto;
    });

    if (unidadesValidas.length > 0) {
      // 3. Seleção Diária
      const indice = obterSementeDiaria(unidadesValidas.length);
      const capituloSorteado = unidadesValidas[indice];

      // 4. Mapeamento e Tradução (Super Rápido em Memória)
      const formatados = capituloSorteado.map(p => {
        // Helper interno de tradução
        const traduzirLivro = (livro, lang) => {
          if (lang !== 'en') return livro;
          const map = {
            'gênesis': 'Genesis', 'êxodo': 'Exodus', 'levítico': 'Leviticus', 'números': 'Numbers', 'deuteronômio': 'Deuteronomy',
            'josué': 'Joshua', 'juízes': 'Judges', 'rute': 'Ruth',
            '1 samuel': '1 Samuel', '2 samuel': '2 Samuel', '1 reis': '1 Kings', '2 reis': '2 Kings',
            '1 crônicas': '1 Chronicles', '2 crônicas': '2 Chronicles',
            'esdras': 'Ezra', 'neemias': 'Nehemiah', 'ester': 'Esther',
            'jó': 'Job', 'salmos': 'Psalms', 'provérbios': 'Proverbs', 'eclesiastes': 'Ecclesiastes', 'cantares': 'Song of Solomon',
            'isaías': 'Isaiah', 'jeremias': 'Jeremiah', 'lamentações': 'Lamentations', 'ezequiel': 'Ezekiel', 'daniel': 'Daniel',
            'oseias': 'Hosea', 'joel': 'Joel', 'amós': 'Amos', 'obadias': 'Obadiah', 'jonas': 'Jonah', 'miqueias': 'Micah',
            'naum': 'Nahum', 'habacuque': 'Habakkuk', 'sofonias': 'Zephaniah', 'ageu': 'Haggai', 'zacarias': 'Zechariah', 'malaquias': 'Malachi',
            'mateus': 'Matthew', 'marcos': 'Mark', 'lucas': 'Luke', 'joão': 'John',
            'atos': 'Acts', 'romanos': 'Romans',
            '1 coríntios': '1 Corinthians', '2 coríntios': '2 Corinthians', 'gálatas': 'Galatians', 'efésios': 'Ephesians',
            'filipenses': 'Philippians', 'colossenses': 'Colossians',
            '1 tessalonicenses': '1 Thessalonians', '2 tessalonicenses': '2 Thessalonians',
            '1 timóteo': '1 Timothy', '2 timóteo': '2 Timothy', 'tito': 'Titus', 'filemom': 'Philemon',
            'hebreus': 'Hebrews', 'tiago': 'James',
            '1 pedro': '1 Peter', '2 pedro': '2 Peter', '1 joão': '1 John', '2 joão': '2 John', '3 joão': '3 John',
            'judas': 'Jude', 'apocalipse': 'Revelation'
          };
          return map[livro.toLowerCase()] || livro;
        };

        const livroDisplay = traduzirLivro(p.livro, idioma);
        const capDisplay = String(p.capitulo).padStart(2, '0');
        const tituloFinal = `${livroDisplay.charAt(0).toUpperCase() + livroDisplay.slice(1)} ${capDisplay}`;

        let catRaw = p.tipo.replace(/-/g, " ").toUpperCase();
        if (idioma === 'en') {
          const catMap = { 'DEVOCIONAL': 'DEVOTIONAL', 'MENSAGEM PASTORAL': 'PASTORAL MESSAGE', 'ORACAO': 'PRAYER' };
          catRaw = catMap[catRaw] || catRaw;
        }

        return {
          ...p,
          imagem: p.tipo === "devocional" ? "/assets/devocional-home.webp" :
            p.tipo === "mensagem-pastoral" ? "/assets/mensagem-pastoral-home.webp" :
              "/assets/oracao-home.webp",
          categoria: catRaw,
          titulo: tituloFinal,
          titulo_en: null,
          conteudo_en: p.texto_en,
          conteudoHtml: p.html || p.conteudoHtml || ""
        };
      });

      setPostsHome(formatados);
      setEstado("ok");
    } else {
      setEstado("vazio");
    }
  }, [rawData, idioma]); // ⚡ Roda quando o idioma muda, MAS NÃO FAZ FETCH DE NOVO

  // Fato: Ordem Inviolável mapeada para a Vitrine "Z"
  const dev = postsHome.find(p => p.tipo === "devocional");
  const msg = postsHome.find(p => p.tipo === "mensagem-pastoral");
  const ora = postsHome.find(p => p.tipo === "oracao");

  // 📝 DICIONÁRIO DE TRADUÇÃO
  const t = {
    pt: {
      welcome: "Bem-vindo ao Penso Logo Creio",
      subtitle: "Espaço para reflexão sobre fé, vida e teologia.",
      loading: "Sincronizando..."
    },
    en: {
      welcome: "Welcome to I Think, Therefore I Believe",
      subtitle: "A space for reflection on faith, life, and theology.",
      loading: "Synchronizing..."
    }
  };

  const text = t[idioma];

  if (estado === "carregando") return <div className="min-h-screen bg-[#050c0a] flex items-center justify-center text-[#D4AF37]">{text.loading}</div>;

  return (
    <>
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL (Top Right) */}

      <section className="relative min-h-[80vh] bg-cover bg-center flex flex-col justify-center items-center text-center text-white pt-32 md:pt-40"
        style={{ backgroundImage: `url("${fundoHero}")`, backgroundAttachment: "fixed" }}>
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <div className="relative z-30">
          <h1 className="text-4xl sm:text-7xl font-['Playfair_Display'] font-bold mb-3 animate-glow"
            style={{ color: "#fff", textShadow: "0 0 25px rgba(212,175,55,0.8)" }}>{text.welcome}</h1>
          <p className="text-lg sm:text-2xl font-['Inter'] mt-2 mb-3 text-gray-200">{text.subtitle}</p>
        </div>
      </section>

      <div className="my-16"><ReflexaoDiaria /></div>

      <main className="container mx-auto px-4 my-24 flex-grow relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-3">
            <div className="flex flex-col items-center gap-[6rem] w-full">
              {/* VITRINE EM "Z" INVIOLÁVEL */}
              <div className="w-full flex justify-center">
                {dev && <ArticleCard post={dev} delay={0.1} />}
              </div>
              {msg && (
                <div className="w-[65%] self-start">
                  <ArticleCard post={msg} delay={0.2} />
                </div>
              )}
              {ora && (
                <div className="w-[65%] self-end">
                  <ArticleCard post={ora} delay={0.3} />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}