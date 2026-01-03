// src/firebase/config.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCptB0SmTC_Cv4zVOHGGX3zzA01IyZM",
  authDomain: "pensologocreio-id-firebase.firebaseapp.com",
  projectId: "pensologocreio-id-firebase",
  storageBucket: "pensologocreio-id-firebase.firebasestorage.app",
  messagingSenderId: "482839755454",
  appId: "1:482839755454:web:f96ba289b3a29c6cbcef",
};

// 🛡️ SINGLETON PATTERN: Verifica se o Firebase já está ligado antes de tentar ligar de novo
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

/**
 * 🛠️ EXPORTAÇÃO COMPATÍVEL (Para os Cards da Home e Artigos)
 * Resolve o SyntaxError de 'getFirebaseDB'
 */
export async function getFirebaseDB() {
  return db;
}

export { db };
export default db;