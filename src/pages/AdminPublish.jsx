// src/pages/AdminPublish.jsx
import React, { useState } from "react";
import { useAuth } from "../firebase/useAuth"; 
import { useNavigate } from "react-router-dom";
import { carregarFirestore } from "../modules/admin/carregarFirestore.js";

export default function AdminPublish() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  
  const [estaSincronizando, setEstaSincronizando] = useState(false);
  const [sincronismoConcluido, setSincronismoConcluido] = useState(false);
  const [mensagemErro, setMensagemErro] = useState("");
  
  // Estados para dados reais do banco
  const [totalArquivos, setTotalArquivos] = useState(8323);
  const [quantidadeSincronizada, setQuantidadeSincronizada] = useState(0);
  const [arquivosAlterados, setArquivosAlterados] = useState([]);

  async function handleLogout() {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  }

  async function iniciarSincronismo() {
    setEstaSincronizando(true);
    setSincronismoConcluido(false);
    setMensagemErro("");
    
    try {
      // 🛡️ Aciona o motor de sincronismo real
      const resultado = await carregarFirestore();
      
      setTotalArquivos(resultado.total);
      setQuantidadeSincronizada(resultado.quantidadeSinc);
      setArquivosAlterados(resultado.nomesArquivos || []);
      
      setSincronismoConcluido(true);
    } catch (error) {
      console.error(error);
      setMensagemErro(error.message || "ERRO: Falha de permissão no Firestore.");
    } finally {
      setEstaSincronizando(false);
    }
  }

  return (
    <div style={{ padding: "2rem", backgroundColor: "#010b0a", minHeight: "100vh", color: "#D4AF37", fontFamily: "'Playfair Display', serif" }}>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem", borderBottom: "1px solid rgba(212, 175, 55, 0.2)", paddingBottom: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", margin: 0 }}>Admin PLC (v22.0)</h1>
          <p style={{ fontSize: "0.8rem", color: "#888", margin: "5px 0 0 0" }}>
            Administrador: <span style={{ color: "#D4AF37" }}>{user?.email}</span>
          </p>
        </div>
        <button onClick={handleLogout} style={{ backgroundColor: "transparent", color: "#ff4d4d", border: "1px solid #ff4d4d", padding: "0.6rem 1.2rem", borderRadius: "4px", cursor: "pointer", fontSize: "0.75rem", fontWeight: "bold" }}>
          ENCERRAR SESSÃO 🚪
        </button>
      </div>

      <div style={{ backgroundColor: "rgba(15, 39, 34, 0.5)", padding: "1.5rem", borderRadius: "8px", border: "1px solid rgba(212, 175, 55, 0.1)", marginBottom: "2rem" }}>
        <h3 style={{ marginTop: 0, fontSize: "1rem", color: "#D4AF37" }}>ARQUIVOS BÍBLICOS INDEXADOS NO CACHE</h3>
        <p style={{ fontSize: "2rem", fontWeight: "bold", margin: "10px 0" }}>{totalArquivos}</p>
        
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {estaSincronizando ? (
            <p style={{ fontSize: "0.9rem", color: "#ccc", margin: 0 }}>🔄 Sincronizando com Firestore (Lote Real)...</p>
          ) : sincronismoConcluido ? (
            <div style={{ width: "100%" }}>
              <p style={{ fontSize: "0.9rem", color: "#4CAF50", margin: "0 0 1rem 0", fontWeight: "bold" }}>✅ Sincronismo concluído. Banco de dados atualizado.</p>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.05)", padding: "1rem", borderRadius: "4px", borderLeft: "4px solid #D4AF37", marginBottom: "1rem" }}>
                <span style={{ fontSize: "0.7rem", color: "#888", textTransform: "uppercase", display: "block" }}>Arquivos sincronizados nesta sessão</span>
                <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>{quantidadeSincronizada}</span>
              </div>

              {arquivosAlterados.length > 0 && (
                <div style={{ backgroundColor: "rgba(0, 0, 0, 0.3)", padding: "1rem", borderRadius: "4px", maxHeight: "200px", overflowY: "auto" }}>
                  <span style={{ fontSize: "0.7rem", color: "#888", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>Lista de arquivos processados:</span>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", fontSize: "0.8rem", color: "#ccc", fontFamily: "monospace" }}>
                    {arquivosAlterados.map((nome, idx) => (
                      <li key={idx} style={{ padding: "3px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>📄 {nome}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <p style={{ fontSize: "0.9rem", color: "#888", margin: 0 }}>Pronto para análise diferencial.</p>
          )}
        </div>
      </div>

      {mensagemErro && (
        <div style={{ backgroundColor: "rgba(255, 77, 77, 0.1)", color: "#ff4d4d", padding: "1rem", borderRadius: "4px", border: "1px solid #ff4d4d", marginBottom: "2rem", fontSize: "0.9rem" }}>
          ❌ {mensagemErro}
        </div>
      )}

      <div style={{ textAlign: "right" }}>
        <button onClick={iniciarSincronismo} disabled={estaSincronizando} style={{ backgroundColor: estaSincronizando ? "#555" : "#D4AF37", color: "#010b0a", padding: "1rem 2.5rem", border: "none", borderRadius: "4px", fontWeight: "bold", fontSize: "1rem", cursor: estaSincronizando ? "not-allowed" : "pointer" }}>
          {estaSincronizando ? "SINCRONIZANDO..." : "SINCRONIZAR AGORA"}
        </button>
      </div>
      
      <footer style={{ marginTop: "4rem", fontSize: "0.7rem", color: "#444", textAlign: "center" }}>
        Penso Logo Creio © 2026 - Gestão de Conteúdo Autorizada
      </footer>
    </div>
  );
}