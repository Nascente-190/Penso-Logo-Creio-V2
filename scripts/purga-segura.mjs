// scripts/purga-segura.mjs
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const backupDir = './backup_home_antigo';
const filesToMove = [
  'src/content/home/devocional.md',
  'src/content/home/mensagem-pastoral.md',
  'src/content/home/oracao.md',
  'src/content/home/calendar',
  'src/data/home-index.json'
];

console.log('🛡️ Iniciando Purga Segura...');

// 1. Cria diretório de backup físico (fora do src)
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir);

// 2. Move os arquivos órfãos
filesToMove.forEach(file => {
  if (fs.existsSync(file)) {
    const dest = path.join(backupDir, path.basename(file));
    fs.renameSync(file, dest);
    console.log(`✅ Movido para backup: ${file}`);
  }
});

console.log('\n🧹 Limpando scripts do package.json...');
// 3. Opcional: Você precisará remover manualmente 'node scripts/build-home-index.mjs' do seu package.json
console.log('⚠️ AVISO: Remova "node scripts/build-home-index.mjs" do seu package.json para evitar erros de arquivo ausente.');