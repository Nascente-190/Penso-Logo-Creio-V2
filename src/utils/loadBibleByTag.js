// src/utils/loadBibleByTag.js
import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";

// Glob LAZY (não carrega nada até ser chamado)
const lazyModules = import.meta.glob("/src/content/biblia/**/*.md", {
  query: "?raw",
  import: "default",
});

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
  console.log("🔍 loadBibleByTag chamado com tag:", tag);

  if (!tag) {
    console.log("❌ Tag vazia");
    return { devocional: [], oracao: [] };
  }

  try {
    const normalizedTag = tag.toLowerCase().trim();
    const tagIndex = await getTagIndex();

    // LOOKUP O(1) no índice (agora com path + slug)
    const indexedItems = tagIndex[normalizedTag];

    if (!indexedItems || indexedItems.length === 0) {
      console.log(`📭 Nenhum arquivo encontrado para tag "${tag}"`);
      return { devocional: [], oracao: [] };
    }

    console.log(`📁 Arquivos indexados para "${tag}":`, indexedItems.length);

    const resultados = { devocional: [], oracao: [] };

    // Set para evitar duplicatas (caso o índice tenha PT e EN)
    const processedSlugs = new Set();

    // CARREGA APENAS OS ARQUIVOS DA TAG (lazy)
    for (const item of indexedItems) {
      // 🛡️ NORMALIZAÇÃO: Garante que estamos pegando o caminho PT
      let relativePath = item.path;
      if (relativePath.endsWith('-en.md')) {
        relativePath = relativePath.replace('-en.md', '.md');
      }

      const fullPath = `/src/content/biblia/${relativePath}`;
      const loader = lazyModules[fullPath];

      if (!loader) {
        // Se falhar (talvez o índice aponte para arquivo inexistente?), tenta usar o original
        // console.warn(`⚠️ Loader não encontrado para normalizado: ${fullPath}`);
        continue;
      }

      try {
        const rawMd = await loader();
        const { data, content } = parseFrontmatter(rawMd);

        // Deduplicação via Slug
        const slug = data.slug || item.slug || relativePath.split("/").pop().replace(".md", "");
        if (processedSlugs.has(slug)) continue;
        processedSlugs.add(slug);

        // console.log(`📄 Processado: ${relativePath}`);

        const tipo = (data?.tipo || "").toLowerCase();

        // ACEITAR APENAS devocional e oracao
        if (tipo !== "devocional" && tipo !== "oracao") {
          // console.log(`   ⏭️ Pulado (tipo: ${tipo})`);
          continue;
        }

        const html = markdownToHtml(content);

        // 🌍 LÓGICA BILÍNGUE (Novo)
        // Tenta carregar título em inglês para a listagem
        let titulo_en = null;
        let texto_en = null;
        try {
          const pathEN = fullPath.replace('.md', '-en.md');
          const loaderEN = lazyModules[pathEN];
          if (loaderEN) {
            const rawEN = await loaderEN();
            const { data: dataEN, content: contentEN } = parseFrontmatter(rawEN);
            if (dataEN.titulo) titulo_en = dataEN.titulo;
            // Captura o conteúdo em inglês também para o excerpt
            if (contentEN) texto_en = contentEN;
          }
        } catch (ignore) {
          // Falha silenciosa se não tiver tradução
        }

        const post = {
          slug,
          titulo: data.titulo || "Sem título",
          titulo_en: titulo_en, // Novo campo
          texto_en: texto_en || null, // Novo campo: Conteúdo em inglês (Markdown bruto)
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
          html,
        };

        if (tipo === "devocional") {
          resultados.devocional.push(post);
          // console.log("   ✅ Adicionado a devocional");
        } else if (tipo === "oracao") {
          resultados.oracao.push(post);
          // console.log("   ✅ Adicionado a oracao");
        }
      } catch (err) {
        console.warn(`⚠️ Erro ao processar ${relativePath}:`, err);
      }
    }

    // console.log("📊 Resultados finais:");
    // console.log("   - Devocionais:", resultados.devocional.length);
    // console.log("   - Orações:", resultados.oracao.length);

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