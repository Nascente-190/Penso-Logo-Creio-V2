// src/utils/loadHomePosts.js
// Versão v3.3 - Preserva lógica técnica e restaura Rótulos Visuais
import { loadDevocionaisBiblia } from "./loadDevocionaisBiblia.js";

const ROTULOS_VISUAIS = {
  "devocional": "DEVOCIONAL",
  "mensagem-pastoral": "MENSAGEM PASTORAL",
  "oracao": "ORAÇÃO"
};

export async function getHomePosts() {
  try {
    const todosBiblia = await loadDevocionaisBiblia();

    const porTipo = {
      "devocional": [],
      "mensagem-pastoral": [],
      "oracao": []
    };

    for (const post of todosBiblia) {
      const tipoOriginal = (post.tipo || "").toLowerCase();
      if (porTipo[tipoOriginal]) porTipo[tipoOriginal].push(post);
    }

    const postsFinal = [];
    const tiposOrdenados = ["devocional", "mensagem-pastoral", "oracao"];

    for (const tipoChave of tiposOrdenados) {
      const lista = porTipo[tipoChave];
      if (lista.length > 0) {
        const maisRecente = lista[0]; 

        postsFinal.push({
          ...maisRecente,
          // MANTÉM o tipo técnico para sorting e CSS (minúsculo)
          tipo: tipoChave, 
          // NOVO: Rótulo formatado para exibição visual nos cards
          categoria: ROTULOS_VISUAIS[tipoChave] || tipoChave.toUpperCase(),
          // Compatibilidade de data
          data: maisRecente.dataOriginal || (maisRecente.data ? maisRecente.data.toLocaleDateString("pt-BR") : ""),
          // Normalização de conteúdo
          conteudo: maisRecente.raw || maisRecente.conteudo || "",
          conteudoHtml: maisRecente.html || maisRecente.conteudoHtml || "",
          imageUrl: maisRecente.imageUrl || maisRecente.imagem,
          imagem: maisRecente.imageUrl || maisRecente.imagem
        });
      }
    }

    return postsFinal;
  } catch (err) {
    console.error("❌ ERRO em getHomePosts():", err);
    return [];
  }
}

export async function getHomePostsByType(tipo, limit = 10) {
  try {
    const todosBiblia = await loadDevocionaisBiblia();
    const normalizedTipo = tipo.toLowerCase();
    const filtrados = todosBiblia.filter(p => (p.tipo || "").toLowerCase() === normalizedTipo);

    return filtrados.slice(0, limit).map(post => ({
      ...post,
      tipo: normalizedTipo,
      categoria: ROTULOS_VISUAIS[normalizedTipo] || normalizedTipo.toUpperCase(),
      data: post.dataOriginal || (post.data ? post.data.toLocaleDateString("pt-BR") : ""),
      conteudo: post.raw || post.conteudo || "",
      conteudoHtml: post.html || post.conteudoHtml || "",
      imageUrl: post.imageUrl || post.imagem,
      imagem: post.imageUrl || post.imagem
    }));
  } catch (err) {
    console.error(`❌ ERRO em getHomePostsByType(${tipo}):`, err);
    return [];
  }
}