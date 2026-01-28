// src/pages/EscadariaDoConhecimento.jsx
// Versão v23.9 — Homologada: Remoção de redundância e manutenção integral da estrutura triple

import React from "react";
import EditorialLayout from "../layouts/EditorialLayout.jsx";
import IndiceBiblico from "../components/IndiceBiblico.jsx";
import useCapituloSelecionado from "../hooks/useCapituloSelecionado.js";
import EditorialSwapTriple from "../components/editorial/EditorialSwapTriple.jsx";

import "../styles/indice-biblico.css";
import "../components/editorial/editorial-grid-triple.css";

export default function EscadariaDoConhecimento() {
  const {
    livro,
    capitulo,
    selecionarCapitulo,
    limparSelecao,
  } = useCapituloSelecionado();

  return (
    <EditorialLayout
      titulo="Escadaria do Conhecimento"
      // 🛡️ INTERFACE: Índice Bíblico para navegação por capítulos
      indice={<IndiceBiblico onSelecionarCapitulo={selecionarCapitulo} />}
    >
      {/* SEM CAPÍTULO SELECIONADO → CONTEÚDO DO DIA */}
      {!capitulo && (
        <EditorialSwapTriple
          principal={{
            tipo: "estudo-tematico",
            titulo: "Estudo Temático Geral",
          }}
          lateral1={{
            tipo: "terminologias-chave",
            titulo: "Terminologias-Chave",
          }}
          lateral2={{
            tipo: "temas-controversos",
            titulo: "Temas Controversos",
          }}
        />
      )}

      {/* COM CAPÍTULO SELECIONADO → CONTEÚDO DO LIVRO */}
      {capitulo && (
        <EditorialSwapTriple
          principal={{
            tipo: "estudo-tematico",
            titulo: "Estudo Temático Geral",
          }}
          lateral1={{
            tipo: "terminologias-chave",
            titulo: "Terminologias-Chave",
          }}
          lateral2={{
            tipo: "temas-controversos",
            titulo: "Temas Controversos",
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