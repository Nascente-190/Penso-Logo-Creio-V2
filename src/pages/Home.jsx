// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import ReflexaoDiaria from "../components/ReflexaoDiaria.jsx";
import { ArticleCard } from "../components/ArticleCard.jsx";

export default function Home() {
  const fundoHero = "/assets/Mockup da Homepage.webp";
  const [postsHome, setPostsHome] = useState([]);
  const [estado, setEstado] = useState("carregando");

  useEffect(() => {
    let montado = true;

    // Fato: Valida conteúdo real ignorando cabeçalhos vazios
    function temMarkdownReal(html) {
      if (!html) return false;
      return html.replace(/<[^>]*>/g, "").trim().length > 50;
    }

    // Fato: Gera uma semente determinística que muda apenas às 01:00 AM
    function obterSementeDiaria(totalCapitulos) {
      const agora = new Date();
      const pivot = new Date(agora);
      if (agora.getHours() < 1) pivot.setDate(pivot.getDate() - 1); // 🛡️ Fato: Regra das 01:00 AM

      const seed = pivot.getFullYear() * 10000 + (pivot.getMonth() + 1) * 100 + pivot.getDate();

      // Hash simples para indexar o array de forma fixa por 24h
      let x = Math.sin(seed) * 10000;
      return Math.floor((x - Math.floor(x)) * totalCapitulos);
    }

    async function load() {
      try {
        setEstado("carregando");

        let todosPosts = [];
        try {
          const response = await fetch("/data/biblia-posts.json");
          if (!response.ok) throw new Error("Falha na rede");
          todosPosts = await response.json();
        } catch (fetchErr) {
          console.warn("Home: Falha ao carregar JSON local.", fetchErr);
          // Poderíamos ter um fallback aqui se necessário
          throw fetchErr;
        }

        // 1. Agrupar por Livro + Capítulo
        const grupos = todosPosts.reduce((acc, post) => {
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

        if (montado && unidadesValidas.length > 0) {
          // 3. Seleção Diária (Índice fixo por data)
          const indice = obterSementeDiaria(unidadesValidas.length);
          const capituloSorteado = unidadesValidas[indice];

          // 4. Mapeamento de Imagens Fixas e Título Padronizado
          const formatados = capituloSorteado.map(p => ({
            ...p,
            imagem:
              p.tipo === "devocional" ? "/assets/devocional-home.webp" :
                p.tipo === "mensagem-pastoral" ? "/assets/mensagem-pastoral-home.webp" :
                  "/assets/oracao-home.webp",
            categoria: p.tipo.replace(/-/g, " ").toUpperCase(),
            titulo: `${p.livro.charAt(0).toUpperCase() + p.livro.slice(1)} ${String(p.capitulo).padStart(2, '0')}`,
            conteudoHtml: p.html || p.conteudoHtml || ""
          }));

          setPostsHome(formatados);
          setEstado("ok");
        } else if (montado) { setEstado("vazio"); }
      } catch (err) {
        console.error("Home: Erro Fatal", err);
        if (montado) setEstado("vazio");
      }
    }
    load();
    return () => { montado = false; };
  }, []);

  // Fato: Ordem Inviolável mapeada para a Vitrine "Z"
  const dev = postsHome.find(p => p.tipo === "devocional");
  const msg = postsHome.find(p => p.tipo === "mensagem-pastoral");
  const ora = postsHome.find(p => p.tipo === "oracao");

  if (estado === "carregando") return <div className="min-h-screen bg-[#050c0a] flex items-center justify-center text-[#D4AF37]">Sincronizando...</div>;

  return (
    <>
      <section className="relative min-h-[80vh] bg-cover bg-center flex flex-col justify-center items-center text-center text-white pt-32 md:pt-40"
        style={{ backgroundImage: `url("${fundoHero}")`, backgroundAttachment: "fixed" }}>
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <div className="relative z-30">
          <h1 className="text-4xl sm:text-7xl font-['Playfair_Display'] font-bold mb-3 animate-glow"
            style={{ color: "#fff", textShadow: "0 0 25px rgba(212,175,55,0.8)" }}>Bem-vindo ao Penso Logo Creio</h1>
          <p className="text-lg sm:text-2xl font-['Inter'] mt-2 mb-3 text-gray-200">Espaço para reflexão sobre fé, vida e teologia.</p>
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