// src/utils/loadSinglePost.js
// Carregador otimizado com lookup 100% confiável via tag-index.json
// Versão v20.0 — Snapshot Integral

import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";

/**
 * 🚀 CARREGAMENTO BÍBLICO (V20.0)
 * Removido globHome (diretório fantasma identificado no Relatório Forense).
 */
const globBiblia = import.meta.glob("../content/biblia/**/*.md", {
  query: "?raw",
  import: "default",
});

// Cache para o mapa reverso (Slug -> Path)
let slugMapZh = null;

async function getSlugToPathMap() {
  if (slugMapZh) return slugMapZh;

  try {
    const response = await fetch('/data/tag-index.json');
    if (!response.ok) throw new Error('Falha ao baixar tag-index');
    const tagIndex = await response.json();

    const map = {};
    for (const [tag, items] of Object.entries(tagIndex)) {
      for (const item of items) {
        if (item.slug) {
          map[item.slug] = `../content/biblia/${item.path}`;
        }
      }
    }
    slugMapZh = map;
    return map;
  } catch (e) {
    console.error("Erro ao gerar mapa de slugs:", e);
    return {};
  }
}

// Função de resolução de imagens com fallback para assets otimizados
function resolverImagemParaPost(data) {
  if (data.imageUrl) return data.imageUrl.replace(/^\/src\/assets\//, '/assets/');
  if (data.imagem) return data.imagem.replace(/^\/src\/assets\//, '/assets/');

  const tipo = (data.tipo || "").toLowerCase();
  const slug = (data.slug || "").toLowerCase();

  // Fallbacks verificados como ativos no dossiê
  if (tipo === "devocional" || slug.includes("devocional")) return "/assets/devocional-home.webp";
  if (tipo === "mensagem-pastoral" || tipo === "pregacao" || slug.includes("mensagem-pastoral")) {
    return "/assets/mensagem-pastoral-home.webp";
  }
  if (tipo === "oracao" || slug.includes("oracao")) return "/assets/oracao-home.webp";

  return null;
}

/**
 * Carrega post por slug com lookup direto 100% confiável (Bíblia)
 */
export async function loadSinglePost(slug) {
  try {
    // 1️⃣ LOOKUP DIRETO (O(1) - Instantâneo!)
    // Carrega o mapa dinamicamente
    const slugToPath = await getSlugToPathMap();
    let pathDireto = slugToPath[slug];

    // 🛡️ NORMALIZAÇÃO: Se o índice apontar para arquivo EN, força PT
    if (pathDireto && pathDireto.endsWith('-en.md')) {
      pathDireto = pathDireto.replace('-en.md', '.md');
    }

    // Se não encontrou pelo índice, tenta busca completa (Fallback)
    if (!pathDireto) {
      for (const [path, loader] of Object.entries(globBiblia)) {
        // Simples verificação se o path termina com o slug (menos robusto mas funcional como fallback)
        if (path.includes(`/${slug}.md`)) {
          pathDireto = path;
          break;
        }
      }
    }

    if (pathDireto) {
      const loader = globBiblia[pathDireto];
      if (loader) {
        // Carrega PT (Principal)
        const raw = await loader();
        const { data, content } = parseFrontmatter(raw);
        const imageUrl = resolverImagemParaPost(data);

        // 🌍 LÓGICA BILÍNGUE (Novo)
        // Tenta carregar arquivo irmão com sufixo -en.md
        let texto_en = null;
        let titulo_en = null;

        const pathEN = pathDireto.replace('.md', '-en.md');
        const loaderEN = globBiblia[pathEN];

        if (loaderEN) {
          try {
            const rawEN = await loaderEN();
            const { data: dataEN, content: contentEN } = parseFrontmatter(rawEN);
            if (contentEN) texto_en = contentEN;
            if (dataEN.titulo) titulo_en = dataEN.titulo;
          } catch (e) {
            console.warn(`⚠️ Tradução encontrada mas falhou ao carregar: ${pathEN}`, e);
          }
        }

        return {
          ...data,
          imagem: imageUrl,
          imageUrl,
          content, // Raw PT content
          fullContent: markdownToHtml(content), // HTML PT
          texto_en, // Raw EN content (Post.jsx fará o markdownToHtml se necessário)
          titulo_en,
          path: pathDireto,
        };
      }
    }

    return null;
  } catch (err) {
    console.error("❌ ERRO em loadSinglePost():", err);
    return null;
  }
}