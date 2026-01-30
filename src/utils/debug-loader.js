
import fs from 'fs';
import path from 'path';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

// ---------------------------------------------------------------
// MOCK DOMPurify because we are in Node
// ---------------------------------------------------------------
const DOMPurify = {
    sanitize: (html) => html // Pass-through for debug
};

// ---------------------------------------------------------------
// COPY OF markdownProcessor.js
// ---------------------------------------------------------------
function parseFrontmatter(raw) {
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
            // Simplified array logic for debug
            data[key] = [];
            return;
        }
        if ((val.startsWith('"') && val.endsWith('"'))) {
            val = val.slice(1, -1);
        }
        data[key] = val;
    });
    return { data, content: body };
}

function markdownToHtml(md) {
    if (!md) return "";
    let html = md;
    // Regex logic
    html = html.replace(/^### (.*)$/gm, "<h3>$1</h3>");
    html = html.replace(/^## (.*)$/gm, "<h2>$1</h2>");
    html = html.replace(/^# (.*)$/gm, "<h1>$1</h1>");
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
    html = html.replace(/(?:\r?\n){2,}/g, "</p><p>");
    html = "<p>" + html + "</p>";
    return DOMPurify.sanitize(html);
}

// ---------------------------------------------------------------
// MAIN DEBUGGER
// ---------------------------------------------------------------

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = path.join(__dirname, '../content/biblia/genesis/01/oracao.md');

console.log(`Reading file: ${filePath}`);

try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    console.log(`File size: ${raw.length} bytes`);

    console.log('--- START RAW HEAD ---');
    console.log(raw.slice(0, 200));
    console.log('--- END RAW HEAD ---');

    const { data, content } = parseFrontmatter(raw);
    console.log('--- FRONTMATTER DATA ---');
    console.log(data);

    console.log('--- CONTENT START ---');
    console.log(content.slice(0, 100));

    const html = markdownToHtml(content);
    console.log('--- HTML RESULT START ---');
    console.log(html.slice(0, 200));
    console.log('--- HTML RESULT END ---');

} catch (e) {
    console.error("Error reading file:", e);
}
