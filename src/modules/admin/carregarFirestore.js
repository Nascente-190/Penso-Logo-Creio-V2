// src/modules/admin/carregarFirestore.js
import { collection, doc, writeBatch, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

export async function carregarFirestore() {
  if (!db) throw new Error("Firestore não inicializado.");

  const metaRef = doc(db, "metadata", "sincronismo_global");
  const metaSnap = await getDoc(metaRef);
  const últimaVez = metaSnap.exists() ? new Date(metaSnap.data().data) : new Date(0);

  const response = await fetch('/data/biblia-posts.json');
  const postsLocais = await response.json();

  // 🛡️ Agora o filtro funciona porque o script acima gera o 'lastModified'
  const editados = postsLocais.filter(p => new Date(p.lastModified) > últimaVez);

  if (editados.length === 0) return { qtd: 0, lista: [] };

  const batch = writeBatch(db);
  const nomes = [];

  editados.forEach(post => {
    const docRef = doc(collection(db, "biblia"), post.slug);
    batch.set(docRef, { ...post, ultimaSincronizacao: new Date().toISOString() });
    nomes.push(post.path);
  });

  await batch.commit();
  await setDoc(metaRef, { data: new Date().toISOString() });

  return { qtd: editados.length, lista: nomes };
}