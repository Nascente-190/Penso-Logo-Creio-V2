import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import oracaoPaginaImg from "../assets/oracao-pagina.webp";
import { versiculosChave } from "../data/versiculos-chaves.js";
import oracoesIndex from "../data/oracao-index.json";

export default function Oracoes() {
  const navigate = useNavigate();
  const [oracoes, setOracoes] = useState([]);
  const [oracao, setOracao] = useState(null);
  const [versiculo, setVersiculo] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    setOracoes(oracoesIndex);
    if (oracoesIndex.length > 0) {
      sortearOracao(oracoesIndex);
    }
    setCarregando(false);
  }, []);

  const sortearOracao = (listaOracoes = oracoes) => {
    if (listaOracoes.length === 0) return;

    setCarregando(true);

    setTimeout(() => {
      const oracaoAleatoria = listaOracoes[Math.floor(Math.random() * listaOracoes.length)];

      // Buscar versículo compatível com tags da oração
      const versiculosCompativeis = versiculosChave.filter(v =>
        v.tags.some(tag => oracaoAleatoria.tags.includes(tag))
      );

      const versiculoAleatorio = versiculosCompativeis.length > 0
        ? versiculosCompativeis[Math.floor(Math.random() * versiculosCompativeis.length)]
        : versiculosChave[Math.floor(Math.random() * versiculosChave.length)];

      setOracao(oracaoAleatoria);
      setVersiculo(versiculoAleatorio);
      setCarregando(false);
    }, 300);
  };

  const abrirOracao = () => {
    if (oracao?.caminho) {
      navigate(oracao.caminho, { state: { from: "/oracoes" } });
    }
  };

  // Efeito spotlight no mouse
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div style={{
      maxWidth: "1400px",
      margin: "0 auto",
      padding: "2rem",
      color: "#e8e8e8",
      fontFamily: "Georgia, serif"
    }}>
      {/* CSS PARA ANIMAÇÕES */}
      <style>{`
        @keyframes breathe {
          0%, 100% {
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.15),
                        0 0 40px rgba(0, 0, 0, 0.85);
          }
          50% {
            box-shadow: 0 0 30px rgba(212, 175, 55, 0.3),
                        0 0 60px rgba(0, 0, 0, 0.85);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .oracao-card {
          position: relative;
          background: radial-gradient(circle at top left, #272012 0%, #050c0a 65%);
          border: 1px solid rgba(212, 175, 55, 0.45);
          border-radius: 24px;
          overflow: hidden;
          animation: breathe 4s ease-in-out infinite, fadeInUp 0.8s ease-out;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .oracao-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            350px circle at var(--mouse-x) var(--mouse-y),
            rgba(212, 175, 55, 0.25),
            transparent 60%
          );
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          z-index: 1;
        }

        .oracao-card:hover::before {
          opacity: 1;
        }

        .oracao-card:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: rgba(212, 175, 55, 0.8);
          box-shadow: 0 0 40px rgba(212, 175, 55, 0.35),
                      0 20px 50px rgba(0, 0, 0, 0.7);
          animation: none;
        }

        .oracao-card-content {
          position: relative;
          z-index: 2;
        }

        .oracao-btn {
          position: relative;
          background: linear-gradient(135deg, #2d2410 0%, #0f0d06 100%);
          border: 1px solid rgba(212, 175, 55, 0.6);
          border-radius: 12px;
          padding: 0.9rem 2rem;
          color: #f4e6b3;
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.4s ease;
          animation: breathe 3s ease-in-out infinite;
        }

        .oracao-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.3),
            transparent
          );
          transition: left 0.5s ease;
        }

        .oracao-btn:hover {
          transform: translateY(-3px);
          border-color: #D4AF37;
          box-shadow: 0 0 25px rgba(212, 175, 55, 0.5),
                      0 10px 30px rgba(0, 0, 0, 0.4);
          animation: none;
        }

        .oracao-btn:hover::before {
          left: 100%;
        }

        .oracao-btn:active {
          transform: translateY(-1px);
        }

        .versiculo-card {
          animation-delay: 0.1s;
        }

        .imagem-card {
          animation-delay: 0.3s;
        }

        .conteudo-card {
          animation-delay: 0.5s;
        }

        .titulo-oracao {
          background: linear-gradient(90deg, #D4AF37, #f4e6b3, #D4AF37);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }
      `}</style>

      <h1 style={{
        textAlign: "center",
        fontSize: "2.5rem",
        fontWeight: "bold",
        marginBottom: "2.5rem",
        color: "#D4AF37",
        animation: "fadeInUp 0.6s ease-out"
      }}>
        Oração
      </h1>

      {/* VERSÍCULO */}
      {versiculo && (
        <div
          className="oracao-card versiculo-card"
          onMouseMove={handleMouseMove}
          style={{
            maxWidth: "900px",
            margin: "0 auto 3rem auto",
            padding: "2rem 2.5rem",
            textAlign: "center"
          }}
        >
          <div className="oracao-card-content">
            <p style={{
              fontSize: "1.15rem",
              fontStyle: "italic",
              color: "#f4e6b3",
              lineHeight: 1.7,
              marginBottom: "1rem"
            }}>
              "{versiculo.texto}"
            </p>
            <p style={{
              fontSize: "0.95rem",
              color: "#D4AF37",
              fontWeight: "bold",
              letterSpacing: "0.05em"
            }}>
              — {versiculo.referencia}
            </p>
          </div>
        </div>
      )}

      {/* GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "380px 1fr",
        gap: "3rem",
        alignItems: "start"
      }}>
        {/* IMAGEM */}
        <div
          className="oracao-card imagem-card"
          onMouseMove={handleMouseMove}
          style={{
            padding: "1.5rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <div className="oracao-card-content">
            <img
              src={oracaoPaginaImg}
              alt="Oração"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
                transition: "transform 0.4s ease"
              }}
            />
          </div>
        </div>

        {/* CONTEÚDO */}
        <div
          className="oracao-card conteudo-card"
          onMouseMove={handleMouseMove}
          style={{ padding: "2.5rem" }}
        >
          <div className="oracao-card-content">
            {carregando ? (
              <p style={{ color: "#f4e6b3", textAlign: "center" }}>Carregando oração...</p>
            ) : oracoes.length === 0 ? (
              <p style={{ color: "#f4e6b3", textAlign: "center" }}>Nenhuma oração disponível ainda.</p>
            ) : oracao ? (
              <>
                <h2
                  className="titulo-oracao"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.8rem",
                    marginBottom: "1.5rem",
                    textAlign: "center"
                  }}
                >
                  {oracao.titulo}
                </h2>

                <div style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                  color: "#e7dec5",
                  textAlign: "center",
                  marginBottom: "2.5rem",
                  fontStyle: "italic",
                  opacity: 0.9
                }}>
                  {oracao.livro.charAt(0).toUpperCase() + oracao.livro.slice(1)} {oracao.capitulo}
                </div>

                <div style={{
                  display: "flex",
                  gap: "1.5rem",
                  justifyContent: "center",
                  flexWrap: "wrap"
                }}>
                  <button
                    className="oracao-btn"
                    onClick={abrirOracao}
                  >
                    🙏 ORAR
                  </button>

                  <button
                    className="oracao-btn"
                    onClick={() => sortearOracao()}
                    disabled={carregando}
                    style={{
                      opacity: carregando ? 0.6 : 1,
                      cursor: carregando ? "not-allowed" : "pointer"
                    }}
                  >
                    ✨ GERAR NOVA ORAÇÃO
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
