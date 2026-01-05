// src/utils/loadTodosBiblia.js
// Versão v23.8 — Arquitetura de Cache Assíncrono (Finalizada)
import { parseFrontmatter, markdownToHtml } from "./markdownProcessor.js";

const cache = new Map();

export async function loadTodosBiblia() {
  const cacheKey = "biblia-todos-completo";
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  try {
    /**
     * 🛡️ MOTOR v23.8: Consumo do JSON pré-processado na pasta public.
     * Elimina o bloqueio da Main Thread ao evitar o processamento síncrono de 8.323 arquivos.
     */
    const response = await fetch('/data/biblia-posts.json');
    if (!response.ok) throw new Error("Arquivo de cache não encontrado.");
    
    const dadosBrutos = await response.json();

    const resultados = dadosBrutos.map(item => {
      const dataPublicacao = normalizarData(item.data);
      if (!dataPublicacao) return null;

      /**
       * 🛡️ TRAVA DE SEGURANÇA: Bloqueio da data fantasma (28/11/2025).
       */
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

    // Ordenação cronológica decrescente
    resultados.sort((a, b) => b.data.getTime() - a.data.getTime());
    
    cache.set(cacheKey, resultados);
    return resultados;

  } catch (error) {
    console.error("Erro crítico no carregamento do cache assíncrono:", error);
    return [];
  }
}

// === FUNÇÕES AUXILIARES DE TRATAMENTO DE DADOS ===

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
  const rotulos = { 
    "devocional": "Devocional", 
    "mensagem-pastoral": "Mensagem Pastoral", 
    "oracao": "Oração" 
  };
  const rotulo = rotulos[tipo] || tipo.charAt(0).toUpperCase() + tipo.slice(1);
  return `${rotulo} - ${L} ${C}`;
}