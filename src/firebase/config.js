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

/**
 * 🛡️ PADRÃO SINGLETON (V20.0)
 * Impede que o Firebase tente se inicializar duas vezes ao navegar entre rotas.
 * Resolve o erro 'Firebase App named [DEFAULT] already exists'.
 */
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

/**
 * 🛠️ EXPORT COMPATIBILIDADE
 * Necessário para que o componente Post.jsx consiga abrir os artigos.
 * Resolve o erro 'does not provide an export named getFirebaseDB'.
 */
export async function getFirebaseDB() {
  return db;
}

export { db };