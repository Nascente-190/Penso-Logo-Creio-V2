// src/pages/CalendarioNovo.jsx
// Versão v23.8 — Gatilho de Prioridade Visual Garantida
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadTodosBiblia } from "../utils/loadTodosBiblia.js";
import Loading from "../components/Loading"; 

export default function CalendarioNovo() {
  const navigate = useNavigate();
  const [arvore, setArvore] = useState({});
  const [open, setOpen] = useState({});
  const [loading, setLoading] = useState(true); 

  const meses = [
    "janeiro","fevereiro","março","abril","maio","junho",
    "julho","agosto","setembro","outubro","novembro","dezembro"
  ];

  const ROTULOS_TIPOS = {
    "devocional": "Devocional",
    "mensagem-pastoral": "Mensagem Pastoral",
    "oracao": "Oração",
    "estudo-tematico": "Estudo Temático",
    "exposicao-homiletica": "Exposição Homilética",
    "temas-controversos": "Temas Controversos",
    "terminologias": "Terminologias"
  };

  useEffect(() => {
    /** * 🛡️ ESTRATÉGIA DE FLUXO:
     * Aumentamos para 200ms. Este tempo é impercetível para o olho humano,
     * mas é o "espaço de manobra" necessário para o navegador renderizar 
     * o componente Loading.jsx completamente antes de iniciar o loop pesado 
     * de 8000+ versículos/posts.
     */
    const timer = setTimeout(() => {
      loadTodosBiblia().then((posts) => {
        const tree = {};

        posts.forEach((p) => {
          if (!(p?.data instanceof Date)) return;

          const isGhostDate = p.data.getFullYear() === 2025 && 
                              p.data.getMonth() === 10 && 
                              p.data.getDate() === 28;
          if (isGhostDate) return;

          const ano = p.data.getFullYear();
          const mesIndex = p.data.getMonth();
          const mesNome = meses[mesIndex];
          const diaNum = p.data.getDate();
          const diaLabel = `${diaNum} de ${mesNome}`;

          if (!tree[ano]) tree[ano] = {};
          if (!tree[ano][mesNome]) tree[ano][mesNome] = {};
          if (!tree[ano][mesNome][diaLabel]) tree[ano][mesNome][diaLabel] = [];

          tree[ano][mesNome][diaLabel].push(p);
        });

        setArvore(tree);
        setLoading(false); 
      });
    }, 200); 

    return () => clearTimeout(timer);
  }, []);

  // 🛡️ O componente Loading é retornado IMEDIATAMENTE.
  if (loading) {
    return <Loading />;
  }

  const toggle = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }));
  const diaNumero = (diaLabel) => parseInt(String(diaLabel).split(" ")[0], 10) || 0;

  const totalAno = (ano) => {
    return Object.keys(arvore[ano] || {}).reduce((acc, m) => {
      const dias = Object.keys(arvore[ano][m] || {});
      return acc + dias.reduce((a, d) => a + (arvore[ano][m][d]?.length || 0), 0);
    }, 0);
  };

  return (
    <section style={{ background: "#111", color: "#eee", minHeight: "100vh", padding: "60px" }}>
      <h3 style={{ fontWeight: "normal", marginBottom: "40px", letterSpacing: "1px", color: "#d9a441" }}>
        POSTAGENS ANTERIORES
      </h3>

      {Object.keys(arvore).length === 0 && <p>Nenhuma postagem encontrada.</p>}

      {Object.keys(arvore)
        .sort((a, b) => Number(b) - Number(a))
        .map((ano) => {
          const keyAno = String(ano);
          const mesesDoAno = Object.keys(arvore[ano] || {}).sort((ma, mb) => meses.indexOf(mb) - meses.indexOf(ma));

          return (
            <div key={ano} style={{ marginBottom: "15px" }}>
              <div style={{ cursor: "pointer", color: "#d9a441", fontSize: "1.2rem", fontWeight: "bold" }} onClick={() => toggle(keyAno)}>
                {open[keyAno] ? "▾" : "▸"} {ano} ({totalAno(ano)})
              </div>

              {open[keyAno] && mesesDoAno.map((mes) => {
                const keyMes = `${ano}-${mes}`;
                const diasDoMes = Object.keys(arvore[ano][mes] || {}).sort((a, b) => diaNumero(b) - diaNumero(a));
                const totalMes = diasDoMes.reduce((acc, d) => acc + (arvore[ano][mes][d]?.length || 0), 0);

                return (
                  <div key={mes} style={{ marginLeft: "25px", marginTop: "10px" }}>
                    <div style={{ cursor: "pointer", color: "#d9a441" }} onClick={() => toggle(keyMes)}>
                      {open[keyMes] ? "▾" : "▸"} {mes} ({totalMes})
                    </div>

                    {open[keyMes] && diasDoMes.map((dia) => {
                      const keyDia = `${ano}-${mes}-${dia}`;
                      const postsDia = arvore[ano][mes][dia] || [];

                      return (
                        <div key={dia} style={{ marginLeft: "25px", marginTop: "5px" }}>
                          <div style={{ cursor: "pointer", color: "#cfcfcf" }} onClick={() => toggle(keyDia)}>
                            {open[keyDia] ? "▾" : "▸"} {dia} ({postsDia.length})
                          </div>

                          {open[keyDia] && postsDia.map((p, i) => (
                            <div key={`${p.slug}-${i}`} style={{ marginLeft: "25px", marginTop: "5px" }}>
                              <div style={{ color: "#f0a93b", cursor: "pointer", fontSize: "14px" }} onClick={() => navigate(`/artigo/${p.slug}`)}>
                                <span style={{ color: "#8a8a8a" }}>{p.livro} {p.capitulo}, </span>
                                <span style={{ color: "#bdbdbd" }}>{ROTULOS_TIPOS[p.tipo] || p.tipo}, </span>
                                <span>{p.titulo}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          );
        })}
    </section>
  );
}