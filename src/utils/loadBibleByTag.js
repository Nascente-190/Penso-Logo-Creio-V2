// src/utils/loadBibleByTag.js
import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";

// Cache para o índice não ser baixado múltiplas vezes
let tagIndexCache = null;

async function getTagIndex() {
  if (tagIndexCache) return tagIndexCache;
  try {
    const response = await fetch('/data/tag-index.json');
    if (!response.ok) throw new Error("Falha ao carregar índice");
    tagIndexCache = await response.json();
    return tagIndexCache;
  } catch (err) {
    console.error("Erro ao carregar tag-index.json:", err);
    return {};
  }
}

export async function loadBibleByTag(tag) {
  // console.log("🔍 loadBibleByTag chamado com tag:", tag);

  if (!tag) {
    return { devocional: [], oracao: [] };
  }

  try {
    const normalizedTag = tag.toLowerCase().trim();
    const tagIndex = await getTagIndex();

    // LOOKUP O(1) no índice
    const indexedItems = tagIndex[normalizedTag];

    if (!indexedItems || indexedItems.length === 0) {
      // console.log(`📭 Nenhum arquivo encontrado para tag "${tag}"`);
      return { devocional: [], oracao: [] };
    }

    const resultados = { devocional: [], oracao: [] };
    const processedSlugs = new Set();
    const basePath = import.meta.env.DEV ? '/src/content/biblia/' : '/content/biblia/';

    // CARREGA ARQUIVOS VIA FETCH (V44.0 - Optimized)
    // Paraleliza os fetches para performance
    const promises = indexedItems.map(async (item) => {
      // 🛡️ NORMALIZAÇÃO: Garante que estamos pegando o caminho PT
      let relativePath = item.path;
      if (relativePath.endsWith('-en.md')) {
        relativePath = relativePath.replace('-en.md', '.md');
      }

      const fullUrl = `${basePath}${relativePath}`;

      try {
        const response = await fetch(fullUrl);
        if (!response.ok) return; // Se falhar fetch, ignora

        const rawMd = await response.text();
        const { data, content } = parseFrontmatter(rawMd);

        // Deduplicação via Slug
        const slug = data.slug || item.slug || relativePath.split("/").pop().replace(".md", "");
        if (processedSlugs.has(slug)) return;
        processedSlugs.add(slug);

        const tipo = (data?.tipo || "").toLowerCase();

        // ACEITAR APENAS devocional e oracao
        if (tipo !== "devocional" && tipo !== "oracao") return;

        const html = markdownToHtml(content);

        // 🌍 LÓGICA BILÍNGUE (Novo)
        let titulo_en = null;
        let texto_en = null;

        // Tenta buscar versão em inglês - Opcional, pode ser lento se muitos itens.
        // Como Temas da Vida lista muitos itens, talvez devêssemos ser lazy aqui ou otimizar.
        // Para MANTER A PERFORMANCE DA LISTAGEM, vamos fazer fetch do EN somente se necessário?
        // Ou fazemos fetch paralelo "fire and forget"?
        // Vamos manter a lógica original: tenta pegar se existir.
        try {
          const urlEN = fullUrl.replace('.md', '-en.md');
          const responseEN = await fetch(urlEN);
          if (responseEN.ok) {
            const rawEN = await responseEN.text();
            const { data: dataEN, content: contentEN } = parseFrontmatter(rawEN);
            if (dataEN.titulo) titulo_en = dataEN.titulo;
            if (contentEN) texto_en = contentEN;
          }
        } catch (ignore) { /* Ignore */ }

        const post = {
          slug,
          titulo: data.titulo || "Sem título",
          titulo_en: titulo_en,
          texto_en: texto_en || null,
          tipo,
          origem: data.origem || "biblia",
          livro: data.livro || "",
          capitulo: data.capitulo || "",
          data: data.data ? new Date(data.data) : null,
          autor: data.autor || "",
          readTime: data.readTime || "",
          imageUrl: data.imageUrl || "",
          tema_principal: data.tema_principal || "",
          tags: Array.isArray(data?.tags) ? data.tags : [],
          html, // MD processado PT
        };

        if (tipo === "devocional") {
          resultados.devocional.push(post);
        } else if (tipo === "oracao") {
          resultados.oracao.push(post);
        }
      } catch (err) {
        console.warn(`⚠️ Erro ao processar ${relativePath}:`, err);
      }
    });

    await Promise.all(promises);

    const ordenar = (arr) =>
      arr.sort((a, b) => {
        if (a.livro !== b.livro) return a.livro.localeCompare(b.livro);
        return parseInt(a.capitulo || 0) - parseInt(b.capitulo || 0);
      });

    ordenar(resultados.devocional);
    ordenar(resultados.oracao);

    return resultados;
  } catch (err) {
    console.error("❌ Erro ao carregar posts bíblicos por tag:", err);
    return { devocional: [], oracao: [] };
  }
}