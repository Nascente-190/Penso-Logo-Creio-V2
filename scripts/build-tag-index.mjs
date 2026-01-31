#!/usr/bin/env node
/**
 * PensoLogoCreio - Tag Index Generator v2
 * Gera índice JSON de tags → {path, slug} para lookup 100% confiável
 * Roda automaticamente em dev e build
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BIBLIA_DIR = path.join(__dirname, '../src/content/biblia');
const OUTPUT_FILE = path.join(__dirname, '../public/data/tag-index.json');

// ============================================
// PARSER DE FRONT-MATTER (replicado de markdownProcessor.js)
// ============================================
function parseFrontmatter(raw) {
  if (!raw || typeof raw !== 'string') {
    return { data: {}, content: '' };
  }

  const txt = raw.trimStart();

  if (!txt.startsWith('---')) {
    return { data: {}, content: raw.trim() };
  }

  const end = txt.indexOf('\n---', 3);
  if (end === -1) {
    return { data: {}, content: raw.trim() };
  }

  const fmBlock = txt.slice(3, end).trim();
  const body = txt.slice(end + 4).trim();
  const data = {};

  fmBlock.split('\n').forEach((line) => {
    const idx = line.indexOf(':');
    if (idx === -1) return;

    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();

    // Suporte a arrays: tags: ["a", "b", "c"]
    if (val.startsWith('[') && val.endsWith(']')) {
      const inner = val.slice(1, -1).trim();
      if (!inner) {
        data[key] = [];
        return;
      }
      const items = inner.split(',').map((item) => {
        let v = item.trim();
        if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
          v = v.slice(1, -1);
        }
        return v;
      });
      data[key] = items;
      return;
    }

    // Remove aspas simples/duplas de strings
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  });

  return { data, content: body };
}

// ... (código existente até indexTags)

// ============================================
// INDEXADOR ESTRUTURAL (V44 - Include ALL files)
// ============================================
const structuralIndex = {};

function indexTags(dir) {
  const tagIndex = {};
  let filesProcessed = 0;
  let filesWithTags = 0;
  let filesWithoutSlug = 0;

  function traverse(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        traverse(fullPath);
      } else if (entry.name.endsWith('.md')) {
        filesProcessed++;

        try {
          const content = fs.readFileSync(fullPath, 'utf8');
          const { data } = parseFrontmatter(content);

          // Caminho relativo frontend
          const relativePath = path.relative(
            path.join(__dirname, '../src/content/biblia'),
            fullPath
          ).replace(/\\/g, '/');

          const slug = data.slug || null;
          if (!slug) filesWithoutSlug++;

          // 1. POPULAR ÍNDICE ESTRUTURAL (Todos os arquivos)
          // Tenta inferir livro/capitulo do path
          const parts = relativePath.split('/');
          if (parts.length >= 3) {
            const livro = parts[parts.length - 3].toLowerCase();
            const capitulo = parts[parts.length - 2];

            if (!structuralIndex[livro]) structuralIndex[livro] = {};
            if (!structuralIndex[livro][capitulo]) structuralIndex[livro][capitulo] = [];

            structuralIndex[livro][capitulo].push({
              path: relativePath,
              slug: slug // Pode ser null, mas ok
            });
          }

          // 2. POPULAR ÍNDICE DE TAGS (Apenas com tags)
          if (data.tags && Array.isArray(data.tags) && data.tags.length > 0) {
            filesWithTags++;

            for (const tag of data.tags) {
              const normalizedTag = tag.toLowerCase().trim();
              if (!tagIndex[normalizedTag]) tagIndex[normalizedTag] = [];
              tagIndex[normalizedTag].push({
                path: relativePath,
                slug: slug
              });
            }
          }
        } catch (error) {
          console.warn(`⚠️  Erro ao processar ${fullPath}: ${error.message}`);
        }
      }
    }
  }

  traverse(dir);
  return { tagIndex, filesProcessed, filesWithTags, filesWithoutSlug };
}

// ============================================
// OTIMIZADOR (remove duplicatas por slug, ordena)
// ============================================
function optimizeIndex(index) {
  const optimized = {};

  for (const [tag, items] of Object.entries(index)) {
    // Remover duplicatas baseando-se no slug
    const uniqueItems = [];
    const seenSlugs = new Set();

    for (const item of items) {
      if (item.slug && !seenSlugs.has(item.slug)) {
        seenSlugs.add(item.slug);
        uniqueItems.push(item);
      } else if (!item.slug) {
        // Manter itens sem slug (embora não sejam ideais)
        uniqueItems.push(item);
      }
    }

    // Ordenar por path
    optimized[tag] = uniqueItems.sort((a, b) => a.path.localeCompare(b.path));
  }

  return Object.keys(optimized)
    .sort()
    .reduce((acc, key) => {
      acc[key] = optimized[key];
      return acc;
    }, {});
}

// EXECUÇÃO PRINCIPAL
console.log('🔍 Indexando tags e estrutura da Bíblia...\n');

if (!fs.existsSync(BIBLIA_DIR)) {
  console.error(`❌ Diretório não encontrado: ${BIBLIA_DIR}`);
  process.exit(1);
}

const { tagIndex, filesProcessed, filesWithTags, filesWithoutSlug } = indexTags(BIBLIA_DIR);
const optimizedIndex = optimizeIndex(tagIndex);

// Garantir diretório
const dataDir = path.dirname(OUTPUT_FILE);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Salvar TAG INDEX (Busca por tema)
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(optimizedIndex, null, 2), 'utf8');

// Salvar STRUCTURE INDEX (Leitura sequencial - INCLUI TUDO)
const STRUCTURE_FILE = path.join(__dirname, '../public/data/structure-index.json');
fs.writeFileSync(STRUCTURE_FILE, JSON.stringify(structuralIndex, null, 2), 'utf8');

console.log('✅ Indexação concluída!\n');
console.log(`📊 Estatísticas:`);
console.log(`   • Arquivos processados (Total): ${filesProcessed}`);
console.log(`   • Arquivos com tags: ${filesWithTags}`);
console.log(`   • Arquivos SEM tags (Recuperados no Structural Index): ${filesProcessed - filesWithTags}`);
console.log(`\n📁 Tags salvas em: ${OUTPUT_FILE}`);
console.log(`📁 Estrutura salva em: ${STRUCTURE_FILE}`);