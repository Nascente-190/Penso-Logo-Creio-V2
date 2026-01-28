// src/pages/CaminhoDasEscrituras.jsx
import React from "react";

import ConteudoDoDia from "../components/ConteudoDoDia.jsx";
import EditorialLayout from "../layouts/EditorialLayout.jsx";
import IndiceBiblico from "../components/IndiceBiblico.jsx";
import useCapituloSelecionado from "../hooks/useCapituloSelecionado.js";

import EditorialSwap from "../components/editorial/EditorialSwap.jsx";

import "../styles/editorial-grid.css";
import "../styles/indice-biblico.css";

export default function CaminhoDasEscrituras() {
  const { livro, capitulo, selecionarCapitulo, limparSelecao } =
    useCapituloSelecionado();

  const mensagemPastoral = {
    titulo: "Mensagem Pastoral",
    resumo: "Uma reflexão pastoral profunda.",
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
    titulo: "Pregação Técnico-Homilética",
    resumo: "Exposição bíblica técnica e precisa.",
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
      titulo="Caminho das Escrituras"
      indice={<IndiceBiblico onSelecionarCapitulo={selecionarCapitulo} />}
    >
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