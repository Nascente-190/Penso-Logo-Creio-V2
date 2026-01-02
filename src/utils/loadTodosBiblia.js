// src/utils/loadTodosBiblia.js
// Loader completo para TODOS os 7 tipos de conteúdo bíblico (para CalendarioNovo)
import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";

const cache = new Map();

/**
 * Varre recursivamente src/content/biblia/ em busca de TODOS os 7 tipos de conteúdo
 */
export async function loadTodosBiblia() {
  const cacheKey = "biblia-todos-completo";

  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  const globBiblia = import.meta.glob(
    [
      "/src/content/biblia/**/devocional-01.md",
      "/src/content/biblia/**/mensagem-pastoral.md",
      "/src/content/biblia/**/oracao.md",
      "/src/content/biblia/**/estudo-tematico.md",
      "/src/content/biblia/**/exposicao-homiletica.md",
      "/src/content/biblia/**/temas-controversos.md",
      "/src/content/biblia/**/terminologias.md",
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
    const pathParts = path.split("/");
    const livroIndex = pathParts.indexOf("biblia") + 1;
    const livro = pathParts[livroIndex] || "";
    const capitulo = pathParts[livroIndex + 1] || "";

    let tipoNormalizado = normalizarTipo(data.tipo || "");

    if (!tipoNormalizado) {
      const filename = (path.split("/").pop() || "").toLowerCase();
      if (filename.includes("devocional")) tipoNormalizado = "devocional";
      else if (filename.includes("mensagem") || filename.includes("pastoral")) tipoNormalizado = "mensagem-pastoral";
      else if (filename.includes("oracao")) tipoNormalizado = "oracao";
      else if (filename.includes("estudo")) tipoNormalizado = "estudo-tematico";
      else if (filename.includes("exposicao") || filename.includes("homiletica")) tipoNormalizado = "exposicao-homiletica";
      else if (filename.includes("controverso")) tipoNormalizado = "temas-controversos";
      else if (filename.includes("terminologia")) tipoNormalizado = "terminologias";
    }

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

  resultados.sort((a, b) => {
    const da = a.data?.getTime?.() || 0;
    const db = b.data?.getTime?.() || 0;
    return db - da;
  });

  cache.set(cacheKey, resultados);
  return resultados;
}

// ========== FUNÇÕES AUXILIARES ==========

function resolverImageUrl(data, tipo) {
  const img = data.imageUrl || data.imagem;
  if (img) return img.replace(/^\/src\/assets\//, '/assets/');

  const fallbacks = {
    "devocional": "/assets/devocional-home.webp",
    "mensagem-pastoral": "/assets/mensagem-pastoral-home.webp",
    "oracao": "/assets/oracao-home.webp",
    "estudo-tematico": "/assets/devocional-home.webp",
    "exposicao-homiletica": "/assets/mensagem-pastoral-home.webp",
    "temas-controversos": "/assets/devocional-home.webp",
    "terminologias": "/assets/devocional-home.webp"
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
  if (t === "estudo" || t === "estudotematico") return "estudo-tematico";
  if (t === "exposicao" || t === "expoisicaohomiletica" || t === "homiletica") return "exposicao-homiletica";
  if (t === "temas" || t === "controversos" || t === "temascontroversors") return "temas-controversos";
  if (t === "terminologia" || t === "terminologias") return "terminologias";
  return t;
}

function gerarTituloPadrao(tipo, livro, capitulo) {
  const L = livro.charAt(0).toUpperCase() + livro.slice(1);
  const C = capitulo.padStart(2, "0");

  const rotulos = {
    "devocional": "Devocional",
    "mensagem-pastoral": "Mensagem Pastoral",
    "oracao": "Oração",
    "estudo-tematico": "Estudo Temático",
    "exposicao-homiletica": "Exposição Homilética",
    "temas-controversos": "Temas Controversos",
    "terminologias": "Terminologias"
  };

  const rotulo = rotulos[tipo] || tipo.charAt(0).toUpperCase() + tipo.slice(1);
  return `${rotulo} - ${L} ${C}`;
}