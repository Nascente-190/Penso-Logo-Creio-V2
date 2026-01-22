// src/modules/admin/carregarFirestore.js - VERSÃO RESTAURADA
import { collection, doc, writeBatch, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

export async function carregarFirestore() {
  console.log("🔧 Iniciando sincronização...");
  
  if (!db) throw new Error("Firestore não inicializado");
  
  // 1. Buscar última sincronização
  const metaRef = doc(db, "metadata", "sincronismo_global");
  const metaSnap = await getDoc(metaRef);
  const ultimaVez = metaSnap.exists() ? new Date(metaSnap.data().data) : new Date(0);
  
  console.log("📅 Última sincronização:", ultimaVez.toISOString());
  
  // 2. Buscar posts locais - CORREÇÃO DO CAMINHO
  const response = await fetch('/data/biblia-posts.json');
  if (!response.ok) {
    throw new Error(`Arquivo não encontrado: ${response.status}`);
  }
  
  const postsLocais = await response.json();
  console.log(`📚 Total de posts locais: ${postsLocais.length}`);
  
  // 3. Filtrar posts editados
  const editados = postsLocais.filter(p => new Date(p.lastModified) > ultimaVez);
  console.log(`🔄 Posts a sincronizar: ${editados.length}`);
  
  if (editados.length === 0) {
    return { qtd: 0, lista: [] };
  }
  
  // 4. Dividir em batches de 500 (limite do Firestore)
  const BATCH_LIMIT = 500;
  const nomes = [];
  let totalProcessados = 0;
  
  for (let i = 0; i < editados.length; i += BATCH_LIMIT) {
    const batch = writeBatch(db);
    const chunk = editados.slice(i, i + BATCH_LIMIT);
    
    chunk.forEach(post => {
      const docRef = doc(collection(db, "biblia"), post.slug);
      batch.set(docRef, { 
        ...post, 
        ultimaSincronizacao: new Date().toISOString() 
      });
      nomes.push(post.path);
    });
    
    await batch.commit();
    totalProcessados += chunk.length;
    console.log(`✅ Batch ${Math.floor(i/BATCH_LIMIT) + 1} completado: ${totalProcessados}/${editados.length}`);
  }
  
  // 5. Atualizar metadata
  await setDoc(metaRef, { 
    data: new Date().toISOString(),
    totalSincronizado: editados.length
  });
  
  console.log(`🎉 Sincronização completa: ${editados.length} posts`);
  
  return { 
    qtd: editados.length, 
    lista: nomes.slice(0, 20) // Limita a 20 itens para não sobrecarregar
  };
}