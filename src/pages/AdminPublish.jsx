// src/pages/AdminPublish.jsx - v25.0 - Interface Interativa com Progresso
import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../firebase/useAuth";
import { useNavigate } from "react-router-dom";
import { carregarFirestore } from "../modules/admin/carregarFirestore.js";

export default function AdminPublish() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const logRef = useRef(null);

  const [status, setStatus] = useState({
    processando: false,
    concluido: false,
    qtd: 0,
    lista: []
  });

  const [progresso, setProgresso] = useState({
    fase: 'idle',
    mensagem: 'Aguardando início...',
    progresso: 0,
    total: 0,
    atual: 0,
    arquivo: '',
    batchAtual: 0,
    totalBatches: 0
  });

  const [arquivosProcessados, setArquivosProcessados] = useState([]);
  const [tempoInicio, setTempoInicio] = useState(null);
  const [tempoDecorrido, setTempoDecorrido] = useState(0);

  // Timer para tempo decorrido
  useEffect(() => {
    let interval;
    if (status.processando && tempoInicio) {
      interval = setInterval(() => {
        setTempoDecorrido(Math.floor((Date.now() - tempoInicio) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [status.processando, tempoInicio]);

  // Auto-scroll do log
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [arquivosProcessados]);

  const formatarTempo = (segundos) => {
    const min = Math.floor(segundos / 60);
    const seg = segundos % 60;
    return `${min}:${seg.toString().padStart(2, '0')}`;
  };

  const handleProgress = (info) => {
    setProgresso(info);

    // Adicionar arquivo ao log se for novo
    if (info.arquivo && !arquivosProcessados.includes(info.arquivo)) {
      setArquivosProcessados(prev => [...prev, info.arquivo]);
    }
  };

  async function iniciar() {
    setStatus({ processando: true, concluido: false, qtd: 0, lista: [] });
    setArquivosProcessados([]);
    setTempoInicio(Date.now());
    setTempoDecorrido(0);
    setProgresso({
      fase: 'iniciando',
      mensagem: 'Iniciando sincronização...',
      progresso: 0,
      total: 0,
      atual: 0,
      arquivo: ''
    });

    try {
      const res = await carregarFirestore(handleProgress);
      setStatus({ processando: false, concluido: true, qtd: res.qtd, lista: res.lista });
    } catch (e) {
      console.error("Erro:", e);
      setProgresso({
        fase: 'erro',
        mensagem: `Erro: ${e.message}`,
        progresso: 0,
        total: 0,
        atual: 0
      });
      setStatus({ processando: false, concluido: false, qtd: 0, lista: [] });
    }
  }

  const getFaseIcon = (fase) => {
    const icons = {
      idle: '⏸️',
      iniciando: '🚀',
      verificando: '🔍',
      carregando: '📥',
      analisando: '🔬',
      sincronizando: '📤',
      gravando: '💾',
      finalizando: '🏁',
      concluido: '✅',
      erro: '❌'
    };
    return icons[fase] || '⏳';
  };

  const getFaseColor = (fase) => {
    const colors = {
      idle: '#888',
      iniciando: '#D4AF37',
      verificando: '#4FC3F7',
      carregando: '#4FC3F7',
      analisando: '#FFB74D',
      sincronizando: '#81C784',
      gravando: '#FF8A65',
      finalizando: '#BA68C8',
      concluido: '#4CAF50',
      erro: '#F44336'
    };
    return colors[fase] || '#D4AF37';
  };

  return (
    <div style={{
      padding: "2rem",
      backgroundColor: "#010b0a",
      minHeight: "100vh",
      color: "#EDEDED",
      fontFamily: "'Inter', sans-serif"
    }}>

      {/* HEADER */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: "2px solid #D4AF37",
        paddingBottom: "15px",
        marginBottom: "30px"
      }}>
        <h1 style={{
          color: '#D4AF37',
          fontFamily: "'Playfair Display', serif",
          fontSize: '2rem',
          margin: 0
        }}>
          Admin PLC <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>v25.0</span>
        </h1>
        <button
          onClick={() => { logout(); navigate("/login"); }}
          style={{
            color: "#F44336",
            background: "rgba(244,67,54,0.1)",
            border: "1px solid rgba(244,67,54,0.3)",
            padding: "8px 20px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            transition: "all 0.3s ease"
          }}
        >
          SAIR
        </button>
      </div>

      {/* PAINEL PRINCIPAL */}
      <div style={{
        background: "linear-gradient(145deg, rgba(20,20,20,0.9), rgba(30,30,30,0.9))",
        border: "1px solid rgba(212,175,55,0.3)",
        borderRadius: "16px",
        padding: "30px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.5)"
      }}>

        {/* STATUS HEADER */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          marginBottom: '25px'
        }}>
          <span style={{ fontSize: '2.5rem' }}>{getFaseIcon(progresso.fase)}</span>
          <div>
            <h2 style={{
              margin: 0,
              color: getFaseColor(progresso.fase),
              fontSize: '1.4rem',
              fontWeight: '700'
            }}>
              {progresso.fase === 'idle' ? 'Pronto para Sincronizar' :
                progresso.fase === 'concluido' ? 'Sincronização Concluída!' :
                  progresso.fase === 'erro' ? 'Erro na Sincronização' :
                    'Sincronização em Andamento'}
            </h2>
            <p style={{
              margin: '5px 0 0 0',
              color: '#aaa',
              fontSize: '0.95rem'
            }}>
              {progresso.mensagem}
            </p>
          </div>

          {/* Tempo decorrido */}
          {status.processando && (
            <div style={{
              marginLeft: 'auto',
              textAlign: 'right',
              background: 'rgba(0,0,0,0.3)',
              padding: '10px 20px',
              borderRadius: '8px'
            }}>
              <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '2px' }}>TEMPO</div>
              <div style={{ fontSize: '1.5rem', color: '#D4AF37', fontFamily: 'monospace', fontWeight: 'bold' }}>
                {formatarTempo(tempoDecorrido)}
              </div>
            </div>
          )}
        </div>

        {/* BARRA DE PROGRESSO */}
        <div style={{
          background: 'rgba(0,0,0,0.4)',
          borderRadius: '12px',
          padding: '3px',
          marginBottom: '20px',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)'
        }}>
          <div style={{
            height: '24px',
            borderRadius: '10px',
            background: `linear-gradient(90deg, ${getFaseColor(progresso.fase)}, ${getFaseColor(progresso.fase)}88)`,
            width: `${progresso.progresso}%`,
            transition: 'width 0.3s ease, background 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: progresso.progresso > 0 ? `0 0 20px ${getFaseColor(progresso.fase)}40` : 'none'
          }}>
            {progresso.progresso > 10 && (
              <span style={{
                color: '#000',
                fontWeight: 'bold',
                fontSize: '0.85rem',
                textShadow: '0 1px 2px rgba(255,255,255,0.3)'
              }}>
                {progresso.progresso}%
              </span>
            )}
          </div>
        </div>

        {/* ESTATÍSTICAS */}
        {(status.processando || status.concluido) && progresso.total > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '15px',
            marginBottom: '25px'
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.3)',
              padding: '15px',
              borderRadius: '10px',
              textAlign: 'center',
              border: '1px solid rgba(212,175,55,0.2)'
            }}>
              <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Arquivos
              </div>
              <div style={{ fontSize: '1.8rem', color: '#D4AF37', fontWeight: 'bold' }}>
                {progresso.atual} <span style={{ fontSize: '1rem', color: '#666' }}>/ {progresso.total}</span>
              </div>
            </div>

            {progresso.totalBatches > 0 && (
              <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '15px',
                borderRadius: '10px',
                textAlign: 'center',
                border: '1px solid rgba(212,175,55,0.2)'
              }}>
                <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Batch
                </div>
                <div style={{ fontSize: '1.8rem', color: '#81C784', fontWeight: 'bold' }}>
                  {progresso.batchAtual} <span style={{ fontSize: '1rem', color: '#666' }}>/ {progresso.totalBatches}</span>
                </div>
              </div>
            )}

            <div style={{
              background: 'rgba(0,0,0,0.3)',
              padding: '15px',
              borderRadius: '10px',
              textAlign: 'center',
              border: '1px solid rgba(212,175,55,0.2)'
            }}>
              <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Progresso
              </div>
              <div style={{ fontSize: '1.8rem', color: '#4FC3F7', fontWeight: 'bold' }}>
                {progresso.progresso}%
              </div>
            </div>
          </div>
        )}

        {/* LOG DE ARQUIVOS */}
        {(status.processando || status.concluido) && arquivosProcessados.length > 0 && (
          <div style={{
            background: 'rgba(0,0,0,0.5)',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.1)',
            marginBottom: '25px',
            overflow: 'hidden'
          }}>
            <div style={{
              padding: '12px 15px',
              background: 'rgba(212,175,55,0.1)',
              borderBottom: '1px solid rgba(212,175,55,0.2)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontWeight: '600', color: '#D4AF37', fontSize: '0.9rem' }}>
                📋 Log de Arquivos Processados
              </span>
              <span style={{ fontSize: '0.8rem', color: '#888' }}>
                {arquivosProcessados.length} arquivo(s)
              </span>
            </div>

            <div
              ref={logRef}
              style={{
                maxHeight: '250px',
                overflowY: 'auto',
                padding: '10px 0',
                fontFamily: 'monospace',
                fontSize: '0.8rem'
              }}
            >
              {arquivosProcessados.map((arquivo, i) => (
                <div
                  key={i}
                  style={{
                    padding: '8px 15px',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    animation: i === arquivosProcessados.length - 1 ? 'fadeIn 0.3s ease' : 'none',
                    background: i === arquivosProcessados.length - 1 && status.processando
                      ? 'rgba(212,175,55,0.1)'
                      : 'transparent'
                  }}
                >
                  <span style={{
                    color: status.concluido || i < arquivosProcessados.length - 1 ? '#4CAF50' : '#D4AF37',
                    fontSize: '1rem'
                  }}>
                    {status.concluido || i < arquivosProcessados.length - 1 ? '✓' : '⏳'}
                  </span>
                  <span style={{
                    color: '#ccc',
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {arquivo}
                  </span>
                  <span style={{ color: '#666', fontSize: '0.75rem' }}>
                    #{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MENSAGEM INICIAL */}
        {progresso.fase === 'idle' && !status.concluido && (
          <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            color: '#888'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '15px', opacity: 0.5 }}>📦</div>
            <p style={{ margin: 0, fontSize: '1.1rem' }}>
              Clique no botão abaixo para iniciar a sincronização de conteúdo bíblico com o Firebase.
            </p>
            <p style={{ margin: '10px 0 0 0', fontSize: '0.9rem', color: '#666' }}>
              Apenas arquivos modificados desde a última sincronização serão enviados.
            </p>
          </div>
        )}

        {/* MENSAGEM CONCLUÍDO */}
        {status.concluido && (
          <div style={{
            textAlign: 'center',
            padding: '30px 20px',
            background: 'rgba(76,175,80,0.1)',
            borderRadius: '10px',
            border: '1px solid rgba(76,175,80,0.3)',
            marginBottom: '20px'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🎉</div>
            <h3 style={{ color: '#4CAF50', margin: '0 0 10px 0', fontSize: '1.5rem' }}>
              Sincronização Completa!
            </h3>
            <p style={{ margin: 0, color: '#81C784', fontSize: '1.1rem' }}>
              <strong>{status.qtd}</strong> arquivo(s) foram publicados com sucesso.
            </p>
            {tempoDecorrido > 0 && (
              <p style={{ margin: '10px 0 0 0', color: '#666', fontSize: '0.9rem' }}>
                Tempo total: {formatarTempo(tempoDecorrido)}
              </p>
            )}
          </div>
        )}

        {/* BOTÃO PRINCIPAL */}
        <button
          onClick={iniciar}
          disabled={status.processando}
          style={{
            width: "100%",
            padding: "18px 30px",
            fontSize: "1.1rem",
            fontWeight: "700",
            letterSpacing: "1px",
            textTransform: "uppercase",
            border: "none",
            borderRadius: "10px",
            cursor: status.processando ? "not-allowed" : "pointer",
            transition: "all 0.3s ease",
            background: status.processando
              ? 'linear-gradient(145deg, #444, #333)'
              : 'linear-gradient(145deg, #D4AF37, #B8942A)',
            color: status.processando ? '#888' : '#000',
            boxShadow: status.processando
              ? 'none'
              : '0 4px 20px rgba(212,175,55,0.4)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {status.processando && (
            <span style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              width: `${progresso.progresso}%`,
              background: 'rgba(255,255,255,0.1)',
              transition: 'width 0.3s ease'
            }} />
          )}
          <span style={{ position: 'relative', zIndex: 1 }}>
            {status.processando ? (
              <>
                <span style={{
                  display: 'inline-block',
                  animation: 'spin 1s linear infinite',
                  marginRight: '10px'
                }}>⚙️</span>
                SINCRONIZANDO... {progresso.progresso}%
              </>
            ) : status.concluido ? (
              '🔄 SINCRONIZAR NOVAMENTE'
            ) : (
              '🚀 SINCRONIZAR ALTERAÇÕES'
            )}
          </span>
        </button>
      </div>

      {/* ANIMAÇÕES CSS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Scrollbar personalizada para o log */
        div::-webkit-scrollbar {
          width: 8px;
        }
        div::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.3);
          border-radius: 4px;
        }
        div::-webkit-scrollbar-thumb {
          background: rgba(212,175,55,0.5);
          border-radius: 4px;
        }
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(212,175,55,0.7);
        }
      `}</style>
    </div>
  );
}
