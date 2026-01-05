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
      if (val.startsWith("[") && val.endsWith("]")) {
        data[key.trim()] = val.slice(1, -1).split(",").map(v => v.trim());
      } else {
        data[key.trim()] = val;
      }
    }
  });
  return { data, content };
}

function markdownToHtmlNode(md) {
  let html = md;
  html = html.replace(/^### (.*)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.*)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.*)$/gm, "<h1>$1</h1>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/(?:\r?\n){2,}/g, "</p><p>");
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
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const { data, content } = parseFrontmatter(raw);
      if (!data.data) continue;
      const pathParts = fullPath.split(path.sep);
      const bibliaIdx = pathParts.indexOf("biblia");
      const livro = pathParts[bibliaIdx + 1] || "";
      const capitulo = pathParts[bibliaIdx + 2] || "";
      resultados.push({
        ...data,
        slug: data.slug || `${livro}-${capitulo}-${(data.tipo || "devocional").toLowerCase()}`,
        titulo: data.titulo || "",
        html: markdownToHtmlNode(content),
        livro,
        capitulo,
        origem: "biblia",
        path: fullPath.split('src/content/biblia/')[1]
      });
    }
  }
}

console.log('🔄 Sincronizando 8.323 arquivos para public/data/biblia-posts.json...');
if (!fs.existsSync(path.dirname(OUTPUT_PATH))) fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
traverse(BASE_PATH);
fs.writeFileSync(OUTPUT_PATH, JSON.stringify(resultados));
console.log(`✅ Cache gerado com sucesso.`);