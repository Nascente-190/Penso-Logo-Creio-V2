// src/utils/markdownProcessor.js
import DOMPurify from "dompurify";

/**
 * ================================================================
 * PLC Markdown Processor — v22.0 (SECURE)
 * ================================================================
 * - Parsing universal de front-matter
 * - Conversão markdown → HTML com Sanitização (DOMPurify)
 * - Cache em memória para performance
 * ================================================================
 */

// ---------------------------------------------------------------
// PARSER UNIVERSAL DE FRONT-MATTER (Mantido Conforme Original)
// ---------------------------------------------------------------
export function parseFrontmatter(raw) {
  if (!raw || typeof raw !== "string") {
    return { data: {}, content: "" };
  }

  const txt = raw.trimStart();

  if (!txt.startsWith("---")) {
    return { data: {}, content: raw.trim() };
  }

  const end = txt.indexOf("\n---", 3);
  if (end === -1) {
    return { data: {}, content: raw.trim() };
  }

  const fmBlock = txt.slice(3, end).trim();
  const body = txt.slice(end + 4).trim();

  const data = {};

  fmBlock.split("\n").forEach((line) => {
    const idx = line.indexOf(":");
    if (idx === -1) return;

    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();

    if (val.startsWith("[") && val.endsWith("]")) {
      const inner = val.slice(1, -1).trim();
      if (!inner) {
        data[key] = [];
        return;
      }
      const items = inner.split(",").map((item) => {
        let v = item.trim();
        if (
          (v.startsWith('"') && v.endsWith('"')) ||
          (v.startsWith("'") && v.endsWith("'"))
        ) {
          v = v.slice(1, -1);
        }
        return v;
      });
      data[key] = items;
      return;
    }

    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }

    data[key] = val;
  });

  return { data, content: body };
}

// ---------------------------------------------------------------
// CONVERSOR DE MARKDOWN → HTML SEGURO (V22.0)
// ---------------------------------------------------------------

const markdownCache = new Map();

export function markdownToHtml(md) {
  if (!md) return "";

  const existing = markdownCache.get(md);
  if (existing) return existing;

  let html = md;

  // Processamento via Regex (Seu motor original)
  html = html.replace(/^### (.*)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.*)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.*)$/gm, "<h1>$1</h1>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/(?:\r?\n){2,}/g, "</p><p>");
  html = "<p>" + html + "</p>";

  /**
   * 🛡️ CAMADA DE SEGURANÇA (DOMPurify)
   * Remove tags perigosas (<script>, <object>) e atributos de execução (onerror, onclick).
   * Resolve o Risco Crítico #2 e #3 do Dossiê v21.0.
   */
  const cleanHtml = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      "b", "i", "em", "strong", "a", "p", "h1", "h2", "h3", "h4", "h5", "h6",
      "ul", "ol", "li", "br", "hr", "blockquote", "img", "span", "div"
    ],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "class", "id", "style", "target"]
  });

  markdownCache.set(md, cleanHtml);

  return cleanHtml;
}