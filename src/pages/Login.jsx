// src/pages/Login.jsx
import React, { useState } from "react";
import { useAuth } from "../firebase/useAuth";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false); // 👁️ Novo estado para visibilidade
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      await login(email, senha);
      navigate("/admin/publish");
    } catch (err) {
      console.error("Erro de login:", err);
      setErro("Acesso negado. Verifique seu e-mail e senha.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main style={{ minHeight: "85vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#010b0a", padding: "1rem" }}>
      <div style={{ backgroundColor: "rgba(15, 39, 34, 0.95)", padding: "2.5rem", borderRadius: "12px", border: "1px solid rgba(212, 175, 55, 0.3)", width: "100%", maxWidth: "400px", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>

        <Helmet>
          <title>Login - Penso Logo Creio</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h2 style={{ color: "#D4AF37", fontFamily: "Georgia, serif", fontSize: "1.8rem", fontWeight: 300 }}>Acesso Restrito</h2>
        </div>

        <form onSubmit={handleSubmit}>
          {erro && (
            <div style={{ backgroundColor: "rgba(255, 77, 77, 0.1)", color: "#ff4d4d", padding: "0.8rem", borderRadius: "4px", marginBottom: "1rem", textAlign: "center", fontSize: "0.9rem", border: "1px solid rgba(255, 77, 77, 0.2)" }}>
              {erro}
            </div>
          )}

          <div style={{ marginBottom: "1.2rem" }}>
            <label style={{ color: "#D4AF37", display: "block", marginBottom: "0.5rem", fontSize: "0.85rem" }}>E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "0.85rem", borderRadius: "6px", border: "1px solid #2a4d45", backgroundColor: "#051412", color: "#fff", outline: "none" }}
              required
            />
          </div>

          <div style={{ marginBottom: "2rem", position: "relative" }}>
            <label style={{ color: "#D4AF37", display: "block", marginBottom: "0.5rem", fontSize: "0.85rem" }}>Palavra-passe</label>
            <input
              type={mostrarSenha ? "text" : "password"} // 👁️ Alterna entre texto e password
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              style={{ width: "100%", padding: "0.85rem", borderRadius: "6px", border: "1px solid #2a4d45", backgroundColor: "#051412", color: "#fff", outline: "none", paddingRight: "2.5rem" }}
              required
            />
            {/* Botão para mostrar/esconder senha */}
            <button
              type="button"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              style={{ position: "absolute", right: "10px", bottom: "10px", background: "none", border: "none", color: "#D4AF37", cursor: "pointer", fontSize: "1.2rem" }}
            >
              {mostrarSenha ? "🙈" : "👁️"}
            </button>
          </div>

          <button
            type="submit"
            disabled={carregando}
            style={{ width: "100%", padding: "1rem", backgroundColor: carregando ? "#555" : "#D4AF37", color: "#010b0a", border: "none", borderRadius: "6px", cursor: carregando ? "not-allowed" : "pointer", fontWeight: "bold", fontSize: "1rem" }}
          >
            {carregando ? "A verificar..." : "Entrar no Painel"}
          </button>
        </form>
      </div>
    </main>
  );
}