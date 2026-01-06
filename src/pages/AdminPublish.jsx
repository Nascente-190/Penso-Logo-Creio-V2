// src/pages/AdminPublish.jsx
import React, { useState } from "react";
import { useAuth } from "../firebase/useAuth"; 
import { useNavigate } from "react-router-dom";
import { carregarFirestore } from "../modules/admin/carregarFirestore.js";

export default function AdminPublish() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState({ processando: false, concluido: false, qtd: 0, lista: [] });

  async function iniciar() {
    setStatus({ ...status, processando: true });
    try {
      const res = await carregarFirestore();
      setStatus({ processando: false, concluido: true, qtd: res.qtd, lista: res.lista });
    } catch (e) {
      alert("Erro de Permissão: Verifique as Regras do Firebase.");
      setStatus({ ...status, processando: false });
    }
  }

  return (
    <div style={{ padding: "2rem", backgroundColor: "#010b0a", minHeight: "100vh", color: "#D4AF37", fontFamily: "serif" }}>
      <h1 style={{ borderBottom: "1px solid #D4AF37", paddingBottom: "10px" }}>Admin PLC v24.3</h1>
      
      <div style={{ background: "rgba(255,255,255,0.05)", padding: "20px", marginTop: "20px", borderRadius: "8px" }}>
        {status.concluido ? (
          <div>
            <h2 style={{ color: "#4CAF50" }}>✅ {status.qtd} ficheiros publicados</h2>
            <div style={{ maxHeight: "200px", overflowY: "auto", fontSize: "0.8rem", color: "#ccc" }}>
              {status.lista.map((n, i) => <div key={i}>📄 {n}</div>)}
            </div>
          </div>
        ) : <p>Aguardando alterações no conteúdo bíblico...</p>}

        <button onClick={iniciar} disabled={status.processando} style={{ marginTop: "20px", width: "100%", padding: "15px", backgroundColor: "#D4AF37", fontWeight: "bold", cursor: "pointer" }}>
          {status.processando ? "SINCRONIZANDO..." : "SINCRONIZAR ALTERAÇÕES"}
        </button>
      </div>
      <button onClick={() => { logout(); navigate("/login"); }} style={{ marginTop: "20px", color: "red", background: "none", border: "none", cursor: "pointer" }}>SAIR</button>
    </div>
  );
}