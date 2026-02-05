// src/utils/loadSinglePost.js
// Carregador otimizado com lookup 100% confiável via tag-index.json
// Versão v20.0 — Snapshot Integral

import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";

/**
 * 🚀 CARREGAMENTO BÍBLICO (V44.0 - Static Fetch)
 * Glob removido para otimização de bundle.
 */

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
          // Normaliza path para uso com fetch
          // Em Dev: /src/content/biblia/...
          // Em Prod: /content/biblia/...
          const basePath = import.meta.env.DEV ? '/src/content/biblia/' : '/content/biblia/';
          map[item.slug] = `${basePath}${item.path}`;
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
 * Carrega post por slug com lookup direto via FETCH (V44.0 - Optimized)
 * Remove dependência de bundle gigante (16k arquivos)
 */
export async function loadSinglePost(slug) {
  try {
    // 1️⃣ LOOKUP DIRETO
    const slugToPath = await getSlugToPathMap();
    let urlDireta = slugToPath[slug];

    if (!urlDireta) {
      // Tentativa de fallback simplista para URL padrão se não estiver no índice
      const basePath = import.meta.env.DEV ? '/src/content/biblia/' : '/content/biblia/';
      // Tenta inferir path baseado no slug (arriscado mas útil)
      // Ex: gen-1 -> genesis/gen-1.md ... difícil saber a pasta.
      // Se falhar o lookup, retornamos null pois fetch cego é ineficiente aqui.
      return null;
    }

    // 🛡️ NORMALIZAÇÃO: Se o índice apontar para arquivo EN, força PT
    if (urlDireta.endsWith('-en.md')) {
      urlDireta = urlDireta.replace('-en.md', '.md');
    }

    // Carrega PT (Principal) via FETCH
    const response = await fetch(urlDireta);
    if (!response.ok) {
      console.warn(`Post não encontrado no servidor: ${urlDireta}`);
      return null;
    }
    const raw = await response.text();
    const { data, content } = parseFrontmatter(raw);
    const imageUrl = resolverImagemParaPost(data);

    // 🌍 LÓGICA BILÍNGUE (Novo)
    // Tenta carregar arquivo irmão com sufixo -en.md
    let texto_en = null;
    let titulo_en = null;

    const urlEN = urlDireta.replace('.md', '-en.md');
    try {
      // Fetch silencioso para a versão EN
      const responseEN = await fetch(urlEN);
      if (responseEN.ok) {
        const rawEN = await responseEN.text();
        const { data: dataEN, content: contentEN } = parseFrontmatter(rawEN);
        if (contentEN) texto_en = contentEN;
        if (dataEN.titulo) titulo_en = dataEN.titulo;
      }
    } catch (e) {
      // Ignora erro de fetch no EN (opcional)
    }

    return {
      ...data,
      imagem: imageUrl,
      imageUrl,
      content, // Raw PT content
      fullContent: markdownToHtml(content), // HTML PT
      texto_en, // Raw EN content (Post.jsx fará o markdownToHtml se necessário)
      titulo_en,
      path: urlDireta,
    };

  } catch (err) {
    console.error("❌ ERRO em loadSinglePost():", err);
    return null;
  }
}