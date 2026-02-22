// src/pages/EscadariaDoConhecimento.jsx
// Versão v23.9 — Homologada: Remoção de redundância e manutenção integral da estrutura triple

import React from "react";
import { Helmet } from "react-helmet-async";
import EditorialLayout from "../layouts/EditorialLayout.jsx";
import IndiceBiblico from "../components/IndiceBiblico.jsx";
import useCapituloSelecionado from "../hooks/useCapituloSelecionado.js";
import EditorialSwapTriple from "../components/editorial/EditorialSwapTriple.jsx";
import { useLanguage } from "../hooks/useLanguage.js";

import "../styles/indice-biblico.css";
import "../components/editorial/editorial-grid-triple.css";

export default function EscadariaDoConhecimento() {
  const { language: idioma, toggleLanguage } = useLanguage();
  const {
    livro,
    capitulo,
    selecionarCapitulo,
    limparSelecao,
  } = useCapituloSelecionado();

  // 📝 DICIONÁRIO DE TRADUÇÃO
  const t = {
    pt: {
      title: "Escadaria do Conhecimento",
      studyTitle: "Estudo Temático Geral",
      termsTitle: "Terminologias-Chave",
      controversyTitle: "Temas Controversos"
    },
    en: {
      title: "Stairway to Knowledge",
      studyTitle: "General Thematic Study",
      termsTitle: "Key Terminologies",
      controversyTitle: "Controversial Themes"
    }
  }[idioma];

  const cards = {
    principal: { tipo: "estudo-tematico", titulo: t.studyTitle },
    lateral1: { tipo: "terminologias-chave", titulo: t.termsTitle },
    lateral2: { tipo: "temas-controversos", titulo: t.controversyTitle }
  };

  return (
    <EditorialLayout
      titulo={t.title}
      // 🛡️ INTERFACE: Índice Bíblico para navegação por capítulos
      indice={<IndiceBiblico onSelecionarCapitulo={selecionarCapitulo} />}
    >
      <Helmet>
        <title>{t.title} | Penso Logo Creio</title>
        <meta name="description" content="Estudos temáticos, terminologias bíblicas e temas controversos organizados por livro e capítulo. Penso Logo Creio." />
      </Helmet>
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL REMOVIDO - AGORA NO NAVBAR */}
      {/* SEM CAPÍTULO SELECIONADO → CONTEÚDO DO DIA */}
      {!capitulo && (
        <EditorialSwapTriple
          principal={cards.principal}
          lateral1={cards.lateral1}
          lateral2={cards.lateral2}
        />
      )}

      {/* COM CAPÍTULO SELECIONADO → CONTEÚDO DO LIVRO */}
      {capitulo && (
        <EditorialSwapTriple
          principal={{
            tipo: "estudo-tematico",
            titulo: t.studyTitle,
          }}
          lateral1={{
            tipo: "terminologias-chave",
            titulo: t.termsTitle,
          }}
          lateral2={{
            tipo: "temas-controversos",
            titulo: t.controversyTitle,
          }}
          livro={livro}
          capitulo={capitulo}
          onVoltar={limparSelecao}
        />
      )}

      {/* 🛡️ FATO: O botão manual "Voltar para o Conteúdo do Dia" foi removido. 
          A navegação elegante (btn-back-library) agora é provida nativamente 
          pelos componentes internos, eliminando a duplicidade visual e 
          preservando a elegância do EditorialLayout. */}
    </EditorialLayout>
  );
}