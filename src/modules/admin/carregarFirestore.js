// src/modules/admin/carregarFirestore.js
import { initializeApp, getApps } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc 
} from "firebase/firestore";

// SUBSTITUA OS VALORES ABAIXO PELOS SEUS DADOS REAIS DO CONSOLE
const firebaseConfig = {
  apiKey: "COLE_AQUI_SUA_API_KEY",
  authDomain: "pensologocreio-id-firebase.firebaseapp.com",
  projectId: "pensologocreio-id-firebase",
  storageBucket: "pensologocreio-id-firebase.appspot.com",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID"
};

export async function carregarFirestore() {
  // Inicializa apenas se não houver um app rodando
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  const db = getFirestore(app);
  
  return { 
    db, 
    collection, 
    doc, 
    setDoc, 
    getDoc 
  };
}