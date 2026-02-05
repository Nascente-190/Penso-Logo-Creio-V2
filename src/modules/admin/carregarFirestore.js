// src/modules/admin/carregarFirestore.js - VERSÃO COM PROGRESSO v2.0
import { collection, doc, writeBatch, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

/**
 * Carrega posts para o Firestore com callback de progresso
 * @param {Function} onProgress - Callback para atualizar progresso
 *   onProgress({ fase, mensagem, progresso, total, atual, arquivo })
 */
export async function carregarFirestore(onProgress = () => {}) {
  console.log("🔧 Iniciando sincronização...");

  if (!db) throw new Error("Firestore não inicializado");

  // FASE 1: Verificando última sincronização
  onProgress({
    fase: 'verificando',
    mensagem: 'Verificando última sincronização...',
    progresso: 0,
    total: 0,
    atual: 0
  });

  const metaRef = doc(db, "metadata", "sincronismo_global");
  const metaSnap = await getDoc(metaRef);
  const ultimaVez = metaSnap.exists() ? new Date(metaSnap.data().data) : new Date(0);

  console.log("📅 Última sincronização:", ultimaVez.toISOString());

  // FASE 2: Carregando posts locais
  onProgress({
    fase: 'carregando',
    mensagem: 'Carregando banco de dados local...',
    progresso: 5,
    total: 0,
    atual: 0
  });

  const response = await fetch('/data/biblia-posts.json');
  if (!response.ok) {
    throw new Error(`Arquivo não encontrado: ${response.status}`);
  }

  const postsLocais = await response.json();
  console.log(`📚 Total de posts locais: ${postsLocais.length}`);

  // FASE 3: Analisando alterações
  onProgress({
    fase: 'analisando',
    mensagem: `Analisando ${postsLocais.length} arquivos...`,
    progresso: 10,
    total: postsLocais.length,
    atual: 0
  });

  const editados = postsLocais.filter(p => new Date(p.lastModified) > ultimaVez);
  console.log(`🔄 Posts a sincronizar: ${editados.length}`);

  if (editados.length === 0) {
    onProgress({
      fase: 'concluido',
      mensagem: 'Nenhuma alteração detectada',
      progresso: 100,
      total: 0,
      atual: 0
    });
    return { qtd: 0, lista: [] };
  }

  // FASE 4: Sincronizando
  onProgress({
    fase: 'sincronizando',
    mensagem: `Preparando ${editados.length} arquivos para upload...`,
    progresso: 15,
    total: editados.length,
    atual: 0
  });

  const BATCH_LIMIT = 500;
  const nomes = [];
  let totalProcessados = 0;

  for (let i = 0; i < editados.length; i += BATCH_LIMIT) {
    const batch = writeBatch(db);
    const chunk = editados.slice(i, i + BATCH_LIMIT);
    const batchNum = Math.floor(i / BATCH_LIMIT) + 1;
    const totalBatches = Math.ceil(editados.length / BATCH_LIMIT);

    // Processar cada item do chunk com progresso individual
    for (let j = 0; j < chunk.length; j++) {
      const post = chunk[j];
      const docRef = doc(collection(db, "biblia"), post.slug);
      batch.set(docRef, {
        ...post,
        ultimaSincronizacao: new Date().toISOString()
      });
      nomes.push(post.path);

      totalProcessados++;

      // Atualizar progresso a cada arquivo
      const progressoBase = 15;
      const progressoRestante = 80;
      const progressoAtual = progressoBase + (progressoRestante * totalProcessados / editados.length);

      onProgress({
        fase: 'sincronizando',
        mensagem: `Batch ${batchNum}/${totalBatches} - Enviando arquivo ${totalProcessados}/${editados.length}`,
        progresso: Math.round(progressoAtual),
        total: editados.length,
        atual: totalProcessados,
        arquivo: post.path,
        batchAtual: batchNum,
        totalBatches: totalBatches
      });
    }

    // Commit do batch
    onProgress({
      fase: 'gravando',
      mensagem: `Gravando batch ${batchNum}/${totalBatches} no Firestore...`,
      progresso: Math.round(15 + (80 * totalProcessados / editados.length)),
      total: editados.length,
      atual: totalProcessados,
      batchAtual: batchNum,
      totalBatches: totalBatches
    });

    await batch.commit();
    console.log(`✅ Batch ${batchNum} completado: ${totalProcessados}/${editados.length}`);
  }

  // FASE 5: Finalizando
  onProgress({
    fase: 'finalizando',
    mensagem: 'Atualizando metadados...',
    progresso: 95,
    total: editados.length,
    atual: editados.length
  });

  await setDoc(metaRef, {
    data: new Date().toISOString(),
    totalSincronizado: editados.length
  });

  // FASE 6: Concluído
  onProgress({
    fase: 'concluido',
    mensagem: `${editados.length} arquivos sincronizados com sucesso!`,
    progresso: 100,
    total: editados.length,
    atual: editados.length
  });

  console.log(`🎉 Sincronização completa: ${editados.length} posts`);

  return {
    qtd: editados.length,
    lista: nomes // Retorna todos os nomes agora
  };
}
