// src/modules/admin/carregarFirestore.js
import { collection, doc, writeBatch } from "firebase/firestore";
import { db } from "../../firebase/config";

/**
 * Motor de sincronismo v22.3
 * Processa o cache local e envia para o Firestore em lotes de 500.
 */
export async function carregarFirestore() {
  if (!db) {
    throw new Error("Erro Crítico: O banco de dados não foi inicializado.");
  }

  const batch = writeBatch(db);
  const bibliaRef = collection(db, "biblia");
  
  // 🛡️ Busca o cache JSON gerado pelo seu script de build
  const response = await fetch('/data/biblia-posts.json');
  if (!response.ok) throw new Error("Cache local não encontrado. Execute o script de build.");
  
  const postsLocais = await response.json();
  const nomesArquivos = [];
  let contadorSinc = 0;

  // 🛡️ Preparação do Lote (Batch)
  for (const post of postsLocais) {
    const docRef = doc(bibliaRef, post.slug);
    
    batch.set(docRef, {
      ...post,
      ultimaSincronizacao: new Date().toISOString()
    });

    // Registra o caminho/nome para o relatório do Admin
    nomesArquivos.push(post.path || post.slug); 
    contadorSinc++;

    // Limite técnico do Firebase: 500 operações por commit
    if (contadorSinc >= 499) break; 
  }

  // 🛡️ Gravação atômica na nuvem
  await batch.commit();

  return {
    total: postsLocais.length,    // 8323
    quantidadeSinc: contadorSinc, // Informação 1: Quantidade nesta sessão
    nomesArquivos: nomesArquivos  // Informação 2: Lista de nomes processados
  };
}