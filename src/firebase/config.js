// src/firebase/config.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 🔐 CONFIGURAÇÃO CENTRALIZADA (V22.3)
// Chave validada caractere por caractere via Screenshot_20260104_001535.jpg
export const firebaseConfig = {
  apiKey: "AIzaSyCPt8QO5mTC_Cv4zVOHGKXXX3zzA10IyZM", 
  authDomain: "pensologocreio-id-firebase.firebaseapp.com",
  projectId: "pensologocreio-id-firebase",
  storageBucket: "pensologocreio-id-firebase.firebasestorage.app",
  messagingSenderId: "482839755454",
  appId: "1:482839755454:web:f96ba2896b382a9cc6bcef"
};

// Inicialização Única (Singleton)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const getFirebaseDB = async () => db;