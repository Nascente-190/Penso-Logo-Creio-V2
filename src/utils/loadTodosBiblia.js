// src/utils/loadTodosBiblia.js
// Versão v23.8 — Arquitetura de Cache Assíncrono (Lógica Original Preservada em Comentários)
import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";

const cache = new Map();

export async function loadTodosBiblia() {
  const cacheKey = "biblia-todos-completo";
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  try {
    /**
     * 🛡️ NOVA FONTE (v23.8): Busca o JSON pré-processado na pasta public.
     * Isso libera a Main Thread para o anel dourado (Loading) funcionar.
     */
    const response = await fetch('/data/biblia-posts.json');
    if (!response.ok) throw new Error("Arquivo de cache não encontrado.");
    
    const dadosBrutos = await response.json();

    const resultados = dadosBrutos.map(item => {
      const dataPublicacao = normalizarData(item.data);
      if (!dataPublicacao) return null;

      const isGhostDate = dataPublicacao.getFullYear() === 2025 && 
                          dataPublicacao.getMonth() === 10 && 
                          dataPublicacao.getDate() === 28;
      if (isGhostDate) return null;

      const tipo = item.tipo || "devocional";
      const imageUrl = resolverImageUrl(item, tipo);

      return {
        ...item,
        data: dataPublicacao,
        imageUrl,
        imagem: imageUrl,
        titulo: item.titulo || gerarTituloPadrao(tipo, item.livro || "", item.capitulo || "")
      };
    }).filter(Boolean);

    resultados.sort((a, b) => b.data.getTime() - a.data.getTime());
    cache.set(cacheKey, resultados);
    return resultados;

  } catch (error) {
    console.warn("Utilizando fallback ou retornando vazio devido a erro no fetch:", error);
    
    /* 🛡️ LINHAS PRESERVADAS (COMENTADAS PARA EVITAR BLOQUEIO):
       Esta era a lógica original que processava 8.323 arquivos em tempo real.
       Mantenha comentada para garantir que a UI não congele.

    const globBiblia = import.meta.glob(
      [ "/src/content/biblia/** /devocional-01.md", ... ],
      { eager: true, query: "?raw", import: "default" }
    );

    const resultadosAntigos = [];
    for (const [path, raw] of Object.entries(globBiblia)) {
      if (!raw) continue;
      const { data, content } = parseFrontmatter(raw);
      if (!data.data) continue;
      // ... resto da lógica original ...
    }
    */
    return [];
  }
}

// === FUNÇÕES AUXILIARES (INTEGRAÇÃO MANTIDA) ===

function resolverImageUrl(data, tipo) {
  const img = data.imageUrl || data.imagem;
  if (img) return img.replace(/^\/src\/assets\//, '/assets/');
  const fallbacks = {
    "devocional": "/assets/devocional-home.webp",
    "mensagem-pastoral": "/assets/mensagem-pastoral-home.webp",
    "oracao": "/assets/oracao-home.webp"
  };
  return fallbacks[tipo] || "/assets/devocional-home.webp";
}

function normalizarData(valor) {
  if (!valor) return null;
  if (valor instanceof Date) return valor;
  const d = new Date(valor);
  return Number.isNaN(d.getTime()) ? null : d;
}

function normalizarTipo(tipo = "") {
  const t = tipo.toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  if (t === "mensagem" || t === "pastoral") return "mensagem-pastoral";
  if (t === "oracao") return "oracao";
  if (t === "devocional") return "devocional";
  if (t === "estudo") return "estudo-tematico";
  if (t === "exposicao" || t === "homiletica") return "exposicao-homiletica";
  if (t === "controverso") return "temas-controversos";
  if (t === "terminologia") return "terminologias";
  return t;
}

function gerarTituloPadrao(tipo, livro, capitulo) {
  if (!livro) return "Postagem";
  const L = livro.charAt(0).toUpperCase() + livro.slice(1);
  const C = capitulo ? capitulo.padStart(2, "0") : "01";
  const rotulos = { "devocional": "Devocional", "mensagem-pastoral": "Mensagem Pastoral", "oracao": "Oração" };
  const rotulo = rotulos[tipo] || tipo.charAt(0).toUpperCase() + tipo.slice(1);
  return `${rotulo} - ${L} ${C}`;
}