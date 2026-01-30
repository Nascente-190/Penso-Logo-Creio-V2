// src/pages/DevocionalDiaria.jsx
// Versão v23.8 — Alinhada ao critério editorial da Homilia
import React from "react";

import ConteudoDoDia from "../components/ConteudoDoDia.jsx";
import EditorialLayout from "../layouts/EditorialLayout.jsx";
import IndiceBiblico from "../components/IndiceBiblico.jsx";
import useCapituloSelecionado from "../hooks/useCapituloSelecionado.js";
import EditorialSwap from "../components/editorial/EditorialSwap.jsx";
import { useLanguage } from "../hooks/useLanguage.js";

import "../styles/editorial-grid.css";
import "../styles/indice-biblico.css";

export default function DevocionalDiaria() {
  const { language: idioma, toggleLanguage } = useLanguage();
  // 🛡️ REAPROVEITAMENTO: Mesma lógica de estado da Homilia
  const { livro, capitulo, selecionarCapitulo, limparSelecao } =
    useCapituloSelecionado();

  // 📝 DICIONÁRIO DE TRADUÇÃO
  const t = {
    pt: {
      title: "Devocional Diária",
      devTitle: "Devocional",
      devSummary: "Uma meditação diária no coração das Escrituras.",
      prayTitle: "Oração do Dia",
      praySummary: "Um momento de intercessão e comunhão."
    },
    en: {
      title: "Daily Devotional",
      devTitle: "Devotional",
      devSummary: "A daily meditation in the heart of Scriptures.",
      prayTitle: "Prayer of the Day",
      praySummary: "A moment of intercession and communion."
    }
  }[idioma];

  // Definição do conteúdo principal (Devocional)
  const devocionalPrincipal = {
    titulo: t.devTitle,
    resumo: t.devSummary,
    imagem: null,
    component: (
      <ConteudoDoDia
        tipo="devocional"
        livro={livro}
        capitulo={capitulo}
        onVoltar={limparSelecao}
      />
    ),
  };

  // Definição do conteúdo alternativo (Oração)
  const oracaoAlternativa = {
    titulo: t.prayTitle,
    resumo: t.praySummary,
    imagem: null,
    component: (
      <ConteudoDoDia
        tipo="oracao"
        livro={livro}
        capitulo={capitulo}
        onVoltar={limparSelecao}
      />
    ),
  };

  return (
    <EditorialLayout
      titulo={t.title}
      // 🛡️ CRITÉRIO HOMILIA: Troca do calendário mensal pelo Índice Bíblico
      indice={<IndiceBiblico onSelecionarCapitulo={selecionarCapitulo} />}
    >
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL REMOVIDO - AGORA NO NAVBAR */}
      {/* 🛡️ INTERFACE: Uso do EditorialSwap para clareza visual */}
      {/* 🛡️ INTERFACE: Uso do EditorialSwap para clareza visual */}
      <div className="mt-4">
        <EditorialSwap
          principal={devocionalPrincipal}
          alternativo={oracaoAlternativa}
        />
      </div>

      {/* 🛡️ FATO: O botão simples manual foi removido. 
          A navegação elegante agora é provida nativamente pelo ArtigoBiblico. */}
    </EditorialLayout>
  );
}