// src/pages/AdminPublish.jsx
// Painel de Controle de Sincronismo — v22.2 (Interface Dinâmica e Segura)

import React, { useState } from "react";
import { useAuth } from "../firebase/useAuth"; // 🛡️ Hook de Autenticação Real
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/config"; // Conexão centralizada
import { collection, writeBatch, doc } from "firebase/firestore";

export default function AdminPublish() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  
  // Estados de Interface e Sincronismo
  const [estaSincronizando, setEstaSincronizando] = useState(false);
  const [sincronismoConcluido, setSincronismoConcluido] = useState(false);
  const [mensagemErro, setMensagemErro] = useState("");
  const [totalArquivos, setTotalArquivos] = useState(8323); // Total da biblioteca indexada

  // 🛡️ Função para encerrar a sessão com segurança
  async function handleLogout() {
    try {
      await logout(); // Finaliza o token no Firebase
      navigate("/login"); // Redireciona para trancar a porta
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  }

  // 🔄 Função de Sincronismo Dinâmica
  async function iniciarSincronismo() {
    setEstaSincronizando(true);
    setSincronismoConcluido(false);
    setMensagemErro("");
    
    try {
      // 🛡️ O Firebase validará seu e-mail: nascente@pensologocreio.com.br
      console.log("Iniciando gravação segura para admin:", user?.email);
      
      // Simulação do processo de análise e escrita
      // Substitua pelo seu loop de processamento de Markdowns
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setSincronismoConcluido(true); // Ativa o feedback visual de sucesso
    } catch (error) {
      console.error(error);
      // Captura o erro de permissão se as regras do Firestore estiverem erradas
      setMensagemErro("ERRO: Missing or insufficient permissions. Verifique as regras no Console Firebase.");
    } finally {
      setEstaSincronizando(false);
    }
  }

  return (
    <div style={{ 
      padding: "2rem", 
      backgroundColor: "#010b0a", 
      minHeight: "100vh", 
      color: "#D4AF37",
      fontFamily: "'Playfair Display', serif"
    }}>
      
      {/* 🛡️ CABEÇALHO DE SEGURANÇA */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "2.5rem", 
        borderBottom: "1px solid rgba(212, 175, 55, 0.2)", 
        paddingBottom: "1rem" 
      }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", margin: 0 }}>Admin PLC (v22.0)</h1>
          <p style={{ fontSize: "0.8rem", color: "#888", margin: "5px 0 0 0" }}>
            Administrador: <span style={{ color: "#D4AF37" }}>{user?.email}</span>
          </p>
        </div>
        
        <button 
          onClick={handleLogout}
          style={{ 
            backgroundColor: "transparent", 
            color: "#ff4d4d", 
            border: "1px solid #ff4d4d", 
            padding: "0.6rem 1.2rem", 
            borderRadius: "4px", 
            cursor: "pointer",
            fontSize: "0.75rem",
            fontWeight: "bold",
            transition: "all 0.2s"
          }}
        >
          ENCERRAR SESSÃO 🚪
        </button>
      </div>

      {/* 📊 PAINEL DE ESTATÍSTICAS DINÂMICO */}
      <div style={{ 
        backgroundColor: "rgba(15, 39, 34, 0.5)", 
        padding: "1.5rem", 
        borderRadius: "8px", 
        border: "1px solid rgba(212, 175, 55, 0.1)",
        marginBottom: "2rem"
      }}>
        <h3 style={{ marginTop: 0, fontSize: "1rem", color: "#D4AF37" }}>ARQUIVOS BÍBLICOS INDEXADOS</h3>
        <p style={{ fontSize: "2rem", fontWeight: "bold", margin: "10px 0" }}>{totalArquivos}</p>
        
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {estaSincronizando ? (
            <p style={{ fontSize: "0.9rem", color: "#ccc", margin: 0 }}>
              🔄 Analisando biblioteca bíblica (Sincronismo Diferencial)...
            </p>
          ) : sincronismoConcluido ? (
            <p style={{ fontSize: "0.9rem", color: "#4CAF50", margin: 0, fontWeight: "bold" }}>
              ✅ Sincronismo concluído. Banco de dados atualizado.
            </p>
          ) : (
            <p style={{ fontSize: "0.9rem", color: "#888", margin: 0 }}>
              Pronto para análise diferencial.
            </p>
          )}
        </div>
      </div>

      {/* ⚠️ MENSAGEM DE ERRO (PERMISSÕES) */}
      {mensagemErro && (
        <div style={{ 
          backgroundColor: "rgba(255, 77, 77, 0.1)", 
          color: "#ff4d4d", 
          padding: "1rem", 
          borderRadius: "4px", 
          border: "1px solid #ff4d4d",
          marginBottom: "2rem",
          fontSize: "0.9rem"
        }}>
          ❌ {mensagemErro}
        </div>
      )}

      {/* 🚀 BOTÃO DE AÇÃO */}
      <div style={{ textAlign: "right" }}>
        <button 
          onClick={iniciarSincronismo}
          disabled={estaSincronizando}
          style={{ 
            backgroundColor: estaSincronizando ? "#555" : "#D4AF37", 
            color: "#010b0a", 
            padding: "1rem 2.5rem", 
            border: "none", 
            borderRadius: "4px",
            fontWeight: "bold", 
            fontSize: "1rem",
            cursor: estaSincronizando ? "not-allowed" : "pointer",
            boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
          }}
        >
          {estaSincronizando ? "SINCRONIZANDO..." : "SINCRONIZAR AGORA"}
        </button>
      </div>

      <footer style={{ marginTop: "4rem", fontSize: "0.7rem", color: "#444", textAlign: "center" }}>
        Penso Logo Creio © 2026 - Gestão de Conteúdo Autorizada
      </footer>
    </div>
  );
}