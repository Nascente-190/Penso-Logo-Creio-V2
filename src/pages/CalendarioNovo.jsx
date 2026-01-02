// src/pages/CalendarioNovo.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadTodosBiblia } from "../utils/loadTodosBiblia.js";

export default function CalendarioNovo() {
  const navigate = useNavigate();
  const [arvore, setArvore] = useState({});
  const [open, setOpen] = useState({});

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
    "terminologias": "Terminologias",
    "pregacao-tecnica": "Pregação Técnica",
    "pregacao-tecnica-homiletica": "Pregação Técnica",
  };

  useEffect(() => {
    loadTodosBiblia().then((posts) => {
      const tree = {};

      posts.forEach((p) => {
        if (!(p?.data instanceof Date)) return;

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
    });
  }, []);

  const toggle = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }));

  const diaNumero = (diaLabel) => {
    const n = parseInt(String(diaLabel).split(" ")[0], 10);
    return Number.isFinite(n) ? n : 0;
  };

  const totalAno = (ano) => {
    const mesesAno = Object.keys(arvore[ano] || {});
    return mesesAno.reduce((acc, m) => {
      const dias = Object.keys(arvore[ano][m] || {});
      const totalMes = dias.reduce((a, d) => a + (arvore[ano][m][d]?.length || 0), 0);
      return acc + totalMes;
    }, 0);
  };

  return (
    <section style={{ background: "#111", color: "#eee", minHeight: "100vh", padding: "60px" }}>
      <h3 style={{ fontWeight: "normal", marginBottom: "20px", letterSpacing: "1px" }}>
        POSTAGENS ANTERIORES
      </h3>

      {Object.keys(arvore)
        .sort((a, b) => Number(b) - Number(a))
        .map((ano) => {
          const keyAno = String(ano);

          const mesesDoAno = Object.keys(arvore[ano] || {}).sort((ma, mb) => {
            const ia = meses.indexOf(ma);
            const ib = meses.indexOf(mb);
            return ib - ia;
          });

          return (
            <div key={ano}>
              {/* ANO */}
              <div
                style={{ cursor: "pointer", color: "#d9a441" }}
                onClick={() => toggle(keyAno)}
              >
                {open[keyAno] ? "▾" : "▸"} {ano} ({totalAno(ano)})
              </div>

              {open[keyAno] &&
                mesesDoAno.map((mes) => {
                  const keyMes = `${ano}-${mes}`;

                  const diasDoMes = Object.keys(arvore[ano][mes] || {}).sort(
                    (a, b) => diaNumero(b) - diaNumero(a)
                  );

                  const totalMes = diasDoMes.reduce(
                    (acc, d) => acc + (arvore[ano][mes][d]?.length || 0),
                    0
                  );

                  return (
                    <div key={mes} style={{ marginLeft: "20px" }}>
                      {/* MÊS */}
                      <div
                        style={{ cursor: "pointer", color: "#d9a441" }}
                        onClick={() => toggle(keyMes)}
                      >
                        {open[keyMes] ? "▾" : "▸"} {mes} ({totalMes})
                      </div>

                      {open[keyMes] &&
                        diasDoMes.map((dia) => {
                          const keyDia = `${ano}-${mes}-${dia}`;
                          const postsDia = arvore[ano][mes][dia] || [];

                          return (
                            <div key={dia} style={{ marginLeft: "20px" }}>
                              {/* DIA */}
                              <div
                                style={{ cursor: "pointer", color: "#cfcfcf" }}
                                onClick={() => toggle(keyDia)}
                              >
                                {open[keyDia] ? "▾" : "▸"} {dia} ({postsDia.length})
                              </div>

                              {/* POSTS */}
                              {open[keyDia] &&
                                postsDia.map((p, i) => {
                                  const livro = p?.livro || "Livro não informado";
                                  const cap = p?.capitulo;
                                  const refBiblica = cap ? `${livro} ${cap}` : `${livro}`;

                                  const tipoRaw = p?.tipo || "";
                                  const tipo =
                                    ROTULOS_TIPOS[tipoRaw] ||
                                    (tipoRaw ? tipoRaw : "Tipo não informado");

                                  // ORDEM: ENDEREÇO, TIPO, TÍTULO
                                  return (
                                    <div key={`${p?.slug || i}-${i}`} style={{ marginLeft: "20px" }}>
                                      <div
                                        style={{
                                          color: "#f0a93b",
                                          cursor: "pointer",
                                          lineHeight: "1.6",
                                          fontSize: "15px",
                                        }}
                                        onClick={() => navigate(`/artigo/${p.slug}`)}
                                      >
                                        <span style={{ color: "#8a8a8a" }}>{refBiblica}, </span>
                                        <span style={{ color: "#bdbdbd" }}>{tipo}, </span>
                                        <span>{p?.titulo}</span>
                                      </div>
                                    </div>
                                  );
                                })}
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
