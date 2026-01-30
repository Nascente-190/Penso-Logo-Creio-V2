// scripts/build-biblia-cache.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_PATH = path.join(__dirname, '../src/content/biblia');
const OUTPUT_PATH = path.join(__dirname, '../public/data/biblia-posts.json');

function parseFrontmatter(raw) {
  const contentStart = raw.indexOf("---", 3);
  if (contentStart === -1) return { data: {}, content: raw };
  const yamlPart = raw.slice(3, contentStart).trim();
  const content = raw.slice(contentStart + 3).trim();
  const data = {};
  yamlPart.split("\n").forEach((line) => {
    const [key, ...rest] = line.split(":");
    if (key && rest.length > 0) {
      const val = rest.join(":").trim().replace(/^["']|["']$/g, "");
      data[key.trim()] = val;
    }
  });
  return { data, content };
}

function markdownToHtmlNode(md) {
  let html = md;
  html = html.replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/(?:\r?\n){2,}/g, "</p><p>");
  return "<p>" + html + "</p>";
}

const resultados = [];

function traverse(currentDir) {
  if (!fs.existsSync(currentDir)) return;
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      traverse(fullPath);
    } else if (entry.name.endsWith('.md')) {
      // 🛡️ IGNORAR ARQUIVOS DE TRADUÇÃO NO LOOP PRINCIPAL
      if (entry.name.endsWith('-en.md')) continue;

      const stats = fs.statSync(fullPath); // 🛡️ CAPTURA A DATA REAL DO DISCO
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const { data, content } = parseFrontmatter(raw);

      // 🌍 PROCURAR TRADUÇÃO (Enrichment)
      let titulo_en = null;
      let conteudo_en = null; // Optional: raw content or html for EN
      const pathEN = fullPath.replace('.md', '-en.md');

      if (fs.existsSync(pathEN)) {
        try {
          const rawEN = fs.readFileSync(pathEN, 'utf-8');
          const { data: dataEN, content: contentEN } = parseFrontmatter(rawEN);
          if (dataEN.titulo) titulo_en = dataEN.titulo;
          // Capture English content converted to HTML 
          conteudo_en = markdownToHtmlNode(contentEN);
        } catch (e) {
          console.warn(`Translation load error: ${pathEN}`, e);
        }
      }

      const pathParts = fullPath.split(path.sep);
      const bibliaIdx = pathParts.indexOf("biblia");
      const livro = pathParts[bibliaIdx + 1] || "";
      const capitulo = pathParts[bibliaIdx + 2] || "";

      resultados.push({
        ...data,
        lastModified: stats.mtime.toISOString(), // 🛡️ CHAVE PARA O SINCRONISMO
        slug: data.slug || `${livro}-${capitulo}-${(data.tipo || "devocional").toLowerCase()}`,
        titulo: data.titulo || "",
        titulo_en: titulo_en, // 🌍 Added Translation
        texto_en: conteudo_en, // 🌍 Added Translation Content (HTML)
        html: markdownToHtmlNode(content),
        livro,
        capitulo,
        origem: "biblia",
        path: fullPath.split('src/content/biblia/')[1]
      });
    }
  }
}

console.log('🔄 Sincronizando metadados temporais...');
traverse(BASE_PATH);
fs.writeFileSync(OUTPUT_PATH, JSON.stringify(resultados));
console.log(`✅ Cache atualizado com datas de modificação reais.`);