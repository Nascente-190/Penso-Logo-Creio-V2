// src/pages/CaminhoDasEscrituras.jsx
import React from "react";
import { Helmet } from "react-helmet-async";

import ConteudoDoDia from "../components/ConteudoDoDia.jsx";
import EditorialLayout from "../layouts/EditorialLayout.jsx";
import IndiceBiblico from "../components/IndiceBiblico.jsx";
import useCapituloSelecionado from "../hooks/useCapituloSelecionado.js";
import { useLanguage } from "../hooks/useLanguage.js";

import EditorialSwap from "../components/editorial/EditorialSwap.jsx";

import "../styles/editorial-grid.css";
import "../styles/indice-biblico.css";

export default function CaminhoDasEscrituras() {
  const { language: idioma, toggleLanguage } = useLanguage();
  const { livro, capitulo, selecionarCapitulo, limparSelecao } =
    useCapituloSelecionado();

  // 📝 DICIONÁRIO DE TRADUÇÃO
  const t = {
    pt: {
      title: "Caminho das Escrituras",
      msgTitle: "Mensagem Pastoral",
      msgSummary: "Uma reflexão pastoral profunda.",
      techTitle: "Pregação Técnico-Homilética",
      techSummary: "Exposição bíblica técnica e precisa."
    },
    en: {
      title: "Path of Scriptures",
      msgTitle: "Pastoral Message",
      msgSummary: "A deep pastoral reflection.",
      techTitle: "Technical-Homiletic Preaching",
      techSummary: "Technical and precise biblical exposition."
    }
  }[idioma];

  const mensagemPastoral = {
    titulo: t.msgTitle,
    resumo: t.msgSummary,
    imagem: null,
    component: (
      <ConteudoDoDia
        tipo="mensagem-pastoral"
        livro={livro}
        capitulo={capitulo}
        onVoltar={limparSelecao}
      />
    ),
  };

  const pregacaoTecnica = {
    titulo: t.techTitle,
    resumo: t.techSummary,
    imagem: null,
    component: (
      <ConteudoDoDia
        tipo="pregacao-tecnica"
        livro={livro}
        capitulo={capitulo}
        onVoltar={limparSelecao}
      />
    ),
  };

  return (
    <EditorialLayout
      titulo={t.title}
      indice={<IndiceBiblico onSelecionarCapitulo={selecionarCapitulo} />}
    >
      <Helmet>
        <title>{t.title} | Penso Logo Creio</title>
        <meta name="description" content="Mensagens pastorais e pregações técnico-homéliticas organizadas por livro e capítulo bíblico. Penso Logo Creio." />
      </Helmet>
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL REMOVIDO - AGORA NO NAVBAR */}
      {/* CARDS DE HOMILIA */}
      <div className="mt-4">
        <EditorialSwap principal={mensagemPastoral} alternativo={pregacaoTecnica} />
      </div>

      {/* 🛡️ FATO: O botão simples manual "Voltar para o Conteúdo do Dia" foi removido. 
          A navegação elegante agora é provida nativamente pelo componente ArtigoBiblico,
          mantendo a integridade visual e funcional da página. */}
    </EditorialLayout>
  );
}