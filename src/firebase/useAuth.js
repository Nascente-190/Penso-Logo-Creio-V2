// src/firebase/useAuth.js
import { useState, useEffect } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "./config"; // 🛡️ Importa a conexão segura centralizada

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Escuta o estado da conexão centralizada
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);

  return { 
    user, 
    loading, 
    login, 
    logout,
    // 🛡️ Validação do Administrador (nascente@pensologocreio.com.br)
    isAdmin: user && user.email === "nascente@pensologocreio.com.br" 
  };
}