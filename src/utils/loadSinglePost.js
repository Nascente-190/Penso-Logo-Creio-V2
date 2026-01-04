// src/utils/loadSinglePost.js
// Carregador otimizado com lookup 100% confiável via tag-index.json
// Versão v20.0 — Snapshot Integral

import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";
import tagIndex from "@data/tag-index.json";

/**
 * 🚀 CARREGAMENTO BÍBLICO (V20.0)
 * Removido globHome (diretório fantasma identificado no Relatório Forense).
 */
const globBiblia = import.meta.glob("../content/biblia/**/*.md", {
  query: "?raw", 
  import: "default",
});

// Criar índice inverso: slug → path (Eficiência O(1))
const slugToPath = {};
for (const [tag, items] of Object.entries(tagIndex)) {
  for (const item of items) {
    if (item.slug) {
      slugToPath[item.slug] = `../content/biblia/${item.path}`;
    }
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
    const pathDireto = slugToPath[slug];
    
    if (pathDireto) {
      const loader = globBiblia[pathDireto];
      if (loader) {
        const raw = await loader();
        const { data, content } = parseFrontmatter(raw);
        const imageUrl = resolverImagemParaPost(data);
        
        return {
          ...data,
          imagem: imageUrl,
          imageUrl,
          content,
          fullContent: markdownToHtml(content),
          path: pathDireto,
        };
      }
    }

    // 2️⃣ FALLBACK: Busca completa (apenas se o índice estiver desatualizado)
    for (const [path, loader] of Object.entries(globBiblia)) {
      const raw = await loader();
      const { data, content } = parseFrontmatter(raw);

      if (data.slug === slug) {
        const imageUrl = resolverImagemParaPost(data);
        return {
          ...data,
          imagem: imageUrl,
          imageUrl,
          content,
          fullContent: markdownToHtml(content),
          path,
        };
      }
    }

    return null;
  } catch (err) {
    console.error("❌ ERRO em loadSinglePost():", err);
    return null;
  }
}