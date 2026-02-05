// src/firebase/useAuth.js - VERSÃO RESTAURADA
import { useState, useEffect } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "./config";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);

  // ✅ RESTAURADO: Lista completa de emails admin
  const allowedEmails = [
    "nascente@pensologocreio.com.br",
    "nascente.pensologocreio@gmail.com", 
    "nascente.marketing@gmail.com",
    "willasnascente@gmail.com"
  ];

  return { 
    user, 
    loading, 
    login, 
    logout,
    // ✅ RESTAURADO: Verifica todos os emails
    isAdmin: user && allowedEmails.includes(user.email)
  };
}