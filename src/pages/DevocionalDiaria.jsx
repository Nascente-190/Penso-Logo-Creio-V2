// src/pages/DevocionalDiaria.jsx
// Versão v23.8 — Alinhada ao critério editorial da Homilia
import React from "react";

import ConteudoDoDia from "../components/ConteudoDoDia.jsx";
import EditorialLayout from "../layouts/EditorialLayout.jsx";
import IndiceBiblico from "../components/IndiceBiblico.jsx";
import useCapituloSelecionado from "../hooks/useCapituloSelecionado.js";
import EditorialSwap from "../components/editorial/EditorialSwap.jsx";

import "../styles/editorial-grid.css";
import "../styles/indice-biblico.css";

export default function DevocionalDiaria() {
  // 🛡️ REAPROVEITAMENTO: Mesma lógica de estado da Homilia
  const { livro, capitulo, selecionarCapitulo, limparSelecao } =
    useCapituloSelecionado();

  // Definição do conteúdo principal (Devocional)
  const devocionalPrincipal = {
    titulo: "Devocional",
    resumo: "Uma meditação diária no coração das Escrituras.",
    imagem: null,
    component: (
      <ConteudoDoDia
        tipo="devocional"
        livro={livro}
        capitulo={capitulo}
      />
    ),
  };

  // Definição do conteúdo alternativo (Oração)
  const oracaoAlternativa = {
    titulo: "Oração do Dia",
    resumo: "Um momento de intercessão e comunhão.",
    imagem: null,
    component: (
      <ConteudoDoDia
        tipo="oracao"
        livro={livro}
        capitulo={capitulo}
      />
    ),
  };

  return (
    <EditorialLayout
      titulo="Devocional Diária"
      // 🛡️ CRITÉRIO HOMILIA: Troca do calendário mensal pelo Índice Bíblico
      indice={<IndiceBiblico onSelecionarCapitulo={selecionarCapitulo} />}
    >
      {/* 🛡️ INTERFACE: Uso do EditorialSwap para clareza visual */}
      <div className="mt-4">
        <EditorialSwap 
          principal={devocionalPrincipal} 
          alternativo={oracaoAlternativa} 
        />
      </div>

      {capitulo && (
        <button
          onClick={limparSelecao}
          className="mt-12 text-sm text-[#D4AF37] underline opacity-80 hover:opacity-100"
        >
          Voltar para a Visão Geral
        </button>
      )}
    </EditorialLayout>
  );
}