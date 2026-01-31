
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://pensologocreio.com.br';
const BIBLIA_POSTS_PATH = path.join(__dirname, '../public/data/biblia-posts.json');
const TAG_INDEX_PATH = path.join(__dirname, '../public/data/tag-index.json');
const OUTPUT_FILE = path.join(__dirname, '../public/sitemap.xml');

// Rotas estáticas importantes
const STATIC_ROUTES = [
    '/',
    '/caminho-das-escrituras',
    '/escadaria-do-conhecimento',
    '/devocional-diaria',
    '/temas-da-vida',
    '/contato',
    '/oracoes',
    '/biblioteca',
    '/calendario',
    '/texto-biblico',
    '/login'
];

function generateSitemap() {
    console.log('🗺️  Iniciando geração de sitemap.xml...');

    if (!fs.existsSync(BIBLIA_POSTS_PATH)) {
        console.error('❌ Arquivo biblia-posts.json não encontrado. Rode o build primeiro.');
        process.exit(1);
    }

    const posts = JSON.parse(fs.readFileSync(BIBLIA_POSTS_PATH, 'utf-8'));
    console.log(`📚 Encontrados ${posts.length} posts (biblia).`);

    let tagsKeys = [];
    if (fs.existsSync(TAG_INDEX_PATH)) {
        const tagsData = JSON.parse(fs.readFileSync(TAG_INDEX_PATH, 'utf-8'));
        tagsKeys = Object.keys(tagsData).filter(t => t !== "");
        console.log(`🏷️  Encontradas ${tagsKeys.length} tags.`);
    }

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

    // 1. Adicionar Rotas Estáticas
    STATIC_ROUTES.forEach(route => {
        xml += `  <url>
    <loc>${BASE_URL}${route}</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
`;
    });

    // 2. Adicionar Rotas de Posts (Bíblia)
    posts.forEach(post => {
        // Tratamento de espaços e caracteres especiais na URL
        const livroEncoded = encodeURIComponent(post.livro);
        const slugEncoded = encodeURIComponent(post.slug);

        // Formatar data para YYYY-MM-DD se possível, ou usar lastModified
        let lastMod = new Date().toISOString().split('T')[0];
        if (post.lastModified) {
            lastMod = new Date(post.lastModified).toISOString().split('T')[0];
        } else if (post.data) {
            // Tenta pegar do campo 'data' do frontmatter
            lastMod = post.data;
        }

        xml += `  <url>
    <loc>${BASE_URL}/biblia/${livroEncoded}/${slugEncoded}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
`;
    });

    // 3. Adicionar Rotas de Tags
    tagsKeys.forEach(tag => {
        const tagEncoded = encodeURIComponent(tag);
        xml += `  <url>
    <loc>${BASE_URL}/temas-da-vida/${tagEncoded}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
`;
    });

    xml += `</urlset>`;

    fs.writeFileSync(OUTPUT_FILE, xml);
    console.log(`✅ Sitemap gerado com sucesso em: ${OUTPUT_FILE}`);
}

generateSitemap();
