// src/utils/loadDevocionaisBiblia.js
// Loader meticuloso para integrar conteúdos da Bíblia na Devocional Diária
import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";

const cache = new Map();

/**
 * Varre recursivamente src/content/biblia/ em busca de devocionais, 
 * mensagens pastorais e orações.
 */
export async function loadDevocionaisBiblia() {
  const cacheKey = "biblia-devocionais-completo";

  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  // Meticulosidade: Busca apenas os arquivos específicos em qualquer nível da Bíblia
  // O padrão /**/ garante que Romanos, Gênesis e futuros livros sejam encontrados.
  const globBiblia = import.meta.glob(
    [
      "/src/content/biblia/**/devocional-01.md",
      "/src/content/biblia/**/mensagem-pastoral.md",
      "/src/content/biblia/**/oracao.md",
    ],
    {
      eager: true,
      query: "?raw",
      import: "default",
    }
  );

  const resultados = [];

  for (const [path, raw] of Object.entries(globBiblia)) {
    if (!raw) continue;

    const { data, content } = parseFrontmatter(raw);

    // Extração precisa de Livro e Capítulo via Path
    const pathParts = path.split("/");
    const livroIndex = pathParts.indexOf("biblia") + 1;
    const livro = pathParts[livroIndex] || "";
    const capitulo = pathParts[livroIndex + 1] || "";

    // Normalização rigorosa do Tipo
    let tipoNormalizado = normalizarTipo(data.tipo || "");

    if (!tipoNormalizado) {
      const filename = (path.split("/").pop() || "").toLowerCase();
      if (filename.includes("devocional")) tipoNormalizado = "devocional";
      else if (filename.includes("mensagem") || filename.includes("pastoral")) tipoNormalizado = "mensagem-pastoral";
      else if (filename.includes("oracao")) tipoNormalizado = "oracao";
    }

    // Geração de metadados consistentes
    const slug = data.slug || `${livro}-${capitulo}-${tipoNormalizado}`;
    const dataPublicacao = normalizarData(data.data);
    const imageUrl = resolverImageUrl(data, tipoNormalizado);
    const titulo = data.titulo || gerarTituloPadrao(tipoNormalizado, livro, capitulo);

    resultados.push({
      ...data,
      titulo,
      tipo: tipoNormalizado || "devocional",
      origem: "biblia",
      livro,
      capitulo,
      slug,
      path,
      data: dataPublicacao,
      dataOriginal: data.data || null,
      imageUrl,
      imagem: imageUrl,
      html: markdownToHtml(content),
      raw: content,
    });
  }

  // Filtrar rascunhos (posts com data placeholder 2025-11-29)
  const publicados = resultados.filter(post => {
    const dataString = post.dataOriginal || "";
    return dataString !== "2025-11-29";
  });

  // Ordenação cronológica (mais recente primeiro)
  publicados.sort((a, b) => {
    const da = a.data?.getTime?.() || 0;
    const db = b.data?.getTime?.() || 0;
    return db - da;
  });

  cache.set(cacheKey, publicados);
  return publicados;
}

// ========== FUNÇÕES AUXILIARES ==========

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
  if (!t) return "";
  if (t === "mensagem" || t === "mensagempastoral" || t === "pastoral") return "mensagem-pastoral";
  if (t === "oracao" || t === "oracaododia") return "oracao";
  if (t === "devocional" || t === "devocionaldiario") return "devocional";
  return t;
}

function gerarTituloPadrao(tipo, livro, capitulo) {
  const L = livro.charAt(0).toUpperCase() + livro.slice(1);
  const C = capitulo.padStart(2, "0");
  if (tipo === "devocional") return `Devocional - ${L} ${C}`;
  if (tipo === "mensagem-pastoral") return `Mensagem Pastoral - ${L} ${C}`;
  if (tipo === "oracao") return `Oração - ${L} ${C}`;
  return `${L} ${C}`;
}