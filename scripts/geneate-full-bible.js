
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

async function generateFullBible() {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const DATA_DIR = path.join(__dirname, '../src/data');
    const PUBLIC_DIR = path.join(__dirname, '../public/data');

    // Load ACF Raw (Portuguese Source)
    const acfPath = path.join(DATA_DIR, 'pt_acf.json');
    if (!fs.existsSync(acfPath)) {
        throw new Error("ACF JSON not found. Please download it first.");
    }
    const acfRaw = fs.readFileSync(acfPath, 'utf-8').replace(/^\uFEFF/, '');
    const acfData = JSON.parse(acfRaw);

    // Load KJV Raw (English Source)
    const kjvPath = path.join(DATA_DIR, 'en_kjv.json');
    if (!fs.existsSync(kjvPath)) {
        throw new Error("KJV JSON not found. Please download it first.");
    }
    const kjvRaw = fs.readFileSync(kjvPath, 'utf-8').replace(/^\uFEFF/, '');
    const kjvData = JSON.parse(kjvRaw);

    // Map KJV books by abbreviation for fast lookup
    const kjvMap = {};
    kjvData.forEach(b => {
        kjvMap[b.abbrev.toLowerCase()] = b;
    });

    // Load Book Names Mapping
    // Dynamic import of the existing ES module
    const { default: livrosSBB } = await import('../src/data/livrosSBB.js');

    const abbrevToName = {};
    livrosSBB.forEach(l => {
        abbrevToName[l.abreviacao.toLowerCase()] = l.nome;
        abbrevToName[l.id.toLowerCase()] = l.nome; // Fallback
    });

    console.log(`Starting merge of ${acfData.length} books...`);

    const fullBible = acfData.map(book => {
        const inputAbbrev = book.abbrev.toLowerCase();
        let name = abbrevToName[inputAbbrev];

        if (!name) {
            // Fallbacks for known discrepancies
            if (inputAbbrev === 'job') name = "Jó";
            else if (inputAbbrev === 'sf') name = "Sofonias";
            else if (inputAbbrev === 'nm') name = "Números";
            else {
                // Try to find by finding the book in SBB that has this id
                const sbbBook = livrosSBB.find(b => b.id === inputAbbrev);
                if (sbbBook) name = sbbBook.nome;
                else {
                    console.warn(`Could not map book abbrev '${inputAbbrev}'. Using capitalized.`);
                    name = inputAbbrev.charAt(0).toUpperCase() + inputAbbrev.slice(1);
                }
            }
        }

        // Get corresponding English book from KJV data
        const enBook = kjvMap[inputAbbrev];

        // Merge chapters
        const chapters = book.chapters.map((cap, cIndex) => {
            return cap.map((verseText, vIndex) => {
                let textEn = "";
                // Try to get parallel English verse
                if (enBook && enBook.chapters[cIndex] && enBook.chapters[cIndex][vIndex]) {
                    textEn = enBook.chapters[cIndex][vIndex];
                }

                // Return enriched object instead of string
                return {
                    text: verseText,
                    text_en: textEn
                };
            });
        });

        return {
            name: name,
            abbrev: inputAbbrev,
            chapters: chapters
        };
    });

    // Ensure public dir exists
    if (!fs.existsSync(PUBLIC_DIR)) fs.mkdirSync(PUBLIC_DIR, { recursive: true });

    // Write to public
    fs.writeFileSync(path.join(PUBLIC_DIR, 'biblia-safe.json'), JSON.stringify(fullBible, null, 2));
    console.log(`Generated full bilingual bible with ${fullBible.length} books at public/data/biblia-safe.json`);
}

generateFullBible().catch(console.error);
