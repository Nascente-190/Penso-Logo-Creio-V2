// src/modules/admin/carregarFirestore.js
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc 
} from "firebase/firestore";
import { db } from "../../firebase/config"; // Importa a conexão real

/**
 * Motor de sincronismo atualizado
 * Removeu os placeholders e agora usa a instância real do Firebase
 */
export async function carregarFirestore() {
  if (!db) {
    throw new Error("Erro Crítico: O banco de dados não foi inicializado no config.js");
  }

  // Retorna o DB real e as funções do Firestore necessárias para o Admin
  return { 
    db, 
    collection, 
    doc, 
    setDoc, 
    getDoc 
  };
}