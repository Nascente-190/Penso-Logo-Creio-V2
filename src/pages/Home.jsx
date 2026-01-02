// src/pages/Home.jsx
import React, { useEffect, useState, useMemo } from "react";
import ReflexaoDiaria from "../components/ReflexaoDiaria.jsx";
import { ArticleCard } from "../components/ArticleCard.jsx";
import { getHomePosts } from "../utils/loadHomePosts.js";

export default function Home() {
  const fundoHero = "/assets/Mockup da Homepage.webp";
  const [postsHome, setPostsHome] = useState([]);
  const [estado, setEstado] = useState("carregando"); // "carregando" | "ok" | "vazio"

  useEffect(() => {
    let montado = true;
    async function load() {
      try {
        setEstado("carregando");
        const posts = await getHomePosts();
        
        if (montado) {
          if (posts && posts.length > 0) {
            setPostsHome(posts);
            setEstado("ok");
          } else {
            setEstado("vazio");
          }
        }
      } catch (err) {
        console.error("ERRO NO LOAD DA HOME:", err);
        if (montado) setEstado("vazio");
      }
    }
    load();
    return () => { montado = false; };
  }, []);

  // ORDEM DEFINITIVA - Mapeada para os tipos da Bíblia
  const ordemDesejada = ["devocional", "mensagem-pastoral", "oracao"];

  const postsOrdenados = useMemo(() => {
    if (postsHome.length === 0) return [];
    return [...postsHome].sort(
      (a, b) => ordemDesejada.indexOf(a.tipo) - ordemDesejada.indexOf(b.tipo)
    );
  }, [postsHome]);

  const mainPost = postsOrdenados[0] || null;
  const secondaryPosts = postsOrdenados.slice(1);

  // Proteção contra Tela Preta: Renderiza um estado de transição
  if (estado === "carregando") {
    return (
      <div className="min-h-screen bg-[#050c0a] flex items-center justify-center">
        <div className="text-[#D4AF37] animate-pulse font-['Playfair_Display'] text-2xl">
          Sincronizando com a Bíblia...
        </div>
      </div>
    );
  }

  return (
    <>
      <section
        className="relative min-h-[80vh] bg-cover bg-center flex flex-col justify-center items-center text-center text-white px-6 overflow-hidden pt-32 md:pt-40"
        style={{
          backgroundImage: `url("${fundoHero}")`,
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50 z-10"></div>

        <div className="relative z-30 flex flex-col items-center w-full">
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-['Playfair_Display'] font-bold mb-3 animate-glow"
            style={{
              color: "#fff",
              textShadow:
                "0 0 25px rgba(212,175,55,0.8), 0 0 10px rgba(255,255,255,0.4), 0 0 4px #D4AF37",
            }}
          >
            Bem-vindo ao Penso Logo Creio
          </h1>

          <p
            className="text-lg sm:text-xl lg:text-2xl font-['Inter'] mt-2 mb-3 animate-glow"
            style={{
              color: "#E0E0E0",
              textShadow:
                "0 0 8px rgba(212,175,55,0.4), 0 1px 2px rgba(0,0,0,0.3)",
            }}
          >
            Um espaço para reflexão sobre fé, vida e teologia.
          </p>
        </div>
      </section>

      <div className="my-16">
        <ReflexaoDiaria />
      </div>

      <main className="relative z-20 container mx-auto px-4 my-24 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-3">
            {estado === "vazio" ? (
              <div className="text-center py-20 text-gray-400">
                Nenhum conteúdo da Bíblia encontrado para exibição.
              </div>
            ) : (
              <div className="flex flex-col items-center gap-[6rem] w-full">
                {/* CARD PRINCIPAL */}
                <div className="w-full flex justify-center">
                  {mainPost && (
                    <ArticleCard post={mainPost} isMain={true} delay={0.1} />
                  )}
                </div>

                {/* CARD SECUNDÁRIO 1 */}
                {secondaryPosts[0] && (
                  <div className="w-[65%] self-start">
                    <ArticleCard
                      post={secondaryPosts[0]}
                      isMain={false}
                      delay={0.2}
                    />
                  </div>
                )}

                {/* CARD SECUNDÁRIO 2 */}
                {secondaryPosts[1] && (
                  <div className="w-[65%] self-end">
                    <ArticleCard
                      post={secondaryPosts[1]}
                      isMain={false}
                      delay={0.3}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}