// src/utils/loadBiblePosts.js
import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";
import livrosSBB from "../data/livrosSBB.js";

const cache = new Map();
let structuralIndex = null; // Cache global da estrutura (Livro -> Capítulo -> Arquivos)

/* ---------------------------------------------------------
   MAPEAMENTO DE IDs (livrosSBB) PARA NOMES DE PASTA
--------------------------------------------------------- */
const ID_PARA_PASTA = livrosSBB.reduce((acc, livro) => {
  acc[livro.id] = livro.nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "");
  return acc;
}, {});

/* ---------------------------------------------------------
   ORDEM CANÔNICA
--------------------------------------------------------- */
export const ORDEM_FACETAS = [
  "pregacao-tecnica",
  "mensagem-pastoral",
  "estudo-tematico",
  "terminologias-chave",
  "temas-controversos",
  "devocional",
  "oracao",
];

/* ---------------------------------------------------------
   HELPER: Constrói índice estrutural a partir do structure-index
   O(n) uma única vez.
--------------------------------------------------------- */
async function getStructure() {
  if (structuralIndex) return structuralIndex;

  try {
    // V44.1 Fix: Use compiled structure index that includes ALL files (tagged & untagged)
    const response = await fetch('/data/structure-index.json');
    if (!response.ok) throw new Error('Falha ao baixar structure-index em loadBiblePosts');

    // O JSON já vem no formato { livro: { capitulo: [files...] } }
    structuralIndex = await response.json();
    return structuralIndex;

  } catch (e) {
    console.error("Erro fatal ao carregar índice bíblico estrutural:", e);
    return {};
  }
}

/* ---------------------------------------------------------
   Função Principal: loadBiblePosts(livro, capitulo)
--------------------------------------------------------- */
export async function loadBiblePosts(livro, capitulo) {
  const cacheKey = `${livro}-${capitulo}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  let livroNormalizado = String(livro).toLowerCase().trim();
  if (ID_PARA_PASTA[livroNormalizado]) {
    livroNormalizado = ID_PARA_PASTA[livroNormalizado];
  }

  const capituloStr = String(capitulo).padStart(2, "0");

  try {
    const structure = await getStructure();

    const capituloData = structure[livroNormalizado]?.[capituloStr];
    if (!capituloData) return [];

    const resultados = [];
    const basePath = import.meta.env.DEV ? '/src/content/biblia/' : '/content/biblia/';

    // fetch paralelo dos arquivos deste capítulo
    const promises = capituloData.map(async (item) => {
      if (item.path.endsWith("-en.md")) return;

      const fullUrl = `${basePath}${item.path}`;

      try {
        const res = await fetch(fullUrl);
        if (!res.ok) return;

        const raw = await res.text();
        const { data, content } = parseFrontmatter(raw);
        const filename = item.path.split("/").pop().replace(".md", "");

        // 🌍 TRADUÇÃO
        let titulo_en = null;
        let texto_en = null;
        try {
          const urlEN = fullUrl.replace('.md', '-en.md');
          const resEN = await fetch(urlEN);
          if (resEN.ok) {
            const rawEN = await resEN.text();
            const { data: dataEN, content: contentEN } = parseFrontmatter(rawEN);
            if (dataEN.titulo) titulo_en = dataEN.titulo;
            if (contentEN) texto_en = contentEN;
          }
        } catch (ignore) { }

        // Normalização de Tipo
        let tipoBruto = (data.tipo || filename).toLowerCase().trim();
        // ... (Mantém a lógica de normalização de tipo existente) ...
        if (tipoBruto.includes("mensagem") || tipoBruto.includes("pastoral")) tipoBruto = "mensagem-pastoral";
        else if (tipoBruto.includes("exposicao") || tipoBruto.includes("pregacao")) tipoBruto = "pregacao-tecnica";
        else if (tipoBruto.includes("estudo")) tipoBruto = "estudo-tematico";
        else if (tipoBruto.includes("terminologia") || tipoBruto.includes("glossario")) tipoBruto = "terminologias-chave";
        else if (tipoBruto.includes("controverso")) tipoBruto = "temas-controversos";
        else if (tipoBruto.includes("devoc")) tipoBruto = "devocional";
        else if (tipoBruto.includes("oracao")) tipoBruto = "oracao";

        resultados.push({
          ...data,
          livro: livroNormalizado,
          capitulo: capituloStr,
          tipo: tipoBruto,
          slug: data.slug || item.slug,
          html: markdownToHtml(content),
          texto_en,
          titulo_en,
          raw: content,
          path: fullUrl
        });

      } catch (e) {
        console.warn("Erro ao carregar post:", item.path);
      }
    });

    await Promise.all(promises);

    resultados.sort((a, b) => {
      const ia = ORDEM_FACETAS.indexOf(a.tipo);
      const ib = ORDEM_FACETAS.indexOf(b.tipo);
      const sa = ia === -1 ? ORDEM_FACETAS.length : ia;
      const sb = ib === -1 ? ORDEM_FACETAS.length : ib;
      return sa - sb;
    });

    cache.set(cacheKey, resultados);
    return resultados;

  } catch (err) {
    console.error("Erro em loadBiblePosts:", err);
    return [];
  }
}

/* ---------------------------------------------------------
   listChapters(livro)
--------------------------------------------------------- */
export async function listChapters(livro) {
  let livroNormalizado = String(livro).toLowerCase().trim();
  if (ID_PARA_PASTA[livroNormalizado]) {
    livroNormalizado = ID_PARA_PASTA[livroNormalizado];
  }

  const structure = await getStructure();
  const caps = structure[livroNormalizado];
  if (!caps) return [];

  return Object.keys(caps).sort((a, b) => parseInt(a) - parseInt(b));
}

/* ---------------------------------------------------------
   listBooks()
--------------------------------------------------------- */
export async function listBooks() {
  const structure = await getStructure();
  return Object.keys(structure).sort();
}
