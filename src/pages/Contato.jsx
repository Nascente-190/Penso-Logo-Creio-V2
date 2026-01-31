import React from "react";

// Estilos globais e da página
import "../styles/animations.css";
import "../styles/contato.css";

import { useLanguage } from "../hooks/useLanguage.js";

export default function Contato() {
  const { language: idioma } = useLanguage();

  // 📝 DICIONÁRIO
  const t = {
    pt: {
      title: "Contate-nos",
      mainQuote: "“Escrever é uma forma de oração. E, quando a oração nasce de um desabafo sincero, a alma respira e o espírito sussurra — inexprimível — aos ouvidos do Deus Eterno. Não há palavra verdadeira que Ele não escute: às vezes responde com o silêncio, outras, com alguém que te lê. Hoje, aqui estou eu, ao teu dispor. Capelão Nascente.”",
      emailLabel: "✉️ E-mail",
      footerQuote: "“Há abismos na alma que só a Graça preenche, e silêncios que só Deus compreende. Mas não caminhe só: partilhar o fardo é, muitas vezes, o segredo da cura. Escreva-me.”",
      formTitle: "Envie sua mensagem",
    },
    en: {
      title: "Contact Us",
      mainQuote: "“Writing is a form of prayer. And when prayer is born from a sincere outburst, the soul breathes and the spirit whispers — inexpressible — to the ears of the Eternal God. There is no true word that He does not hear: sometimes He answers with silence, other times, with someone who reads you. Today, here I am, at your disposal. Chaplain Nascente.”",
      emailLabel: "✉️ E-mail",
      footerQuote: "“There are abysses in the soul that only Grace fills, and silences that only God understands. But do not walk alone: sharing the burden is often the secret of healing. Write to me.”",
      formTitle: "Send your message",
    }
  }[idioma];

  return (
    <section className="contato-section">

      {/* =======================
          COLUNA ESQUERDA
      ======================== */}
      <div className="contato-texto-coluna">

        <h1 className="contato-titulo">{t.title}</h1>

        <p className="frase-principal">
          {t.mainQuote}
        </p>

        <div className="contato-info-grupo">
          <div>
            <p className="info-titulo">{t.emailLabel}</p>
            <a
              href="mailto:nascente@pensologocreio.com.br"
              className="info-link"
            >
              nascente@pensologocreio.com.br
            </a>
          </div>


        </div>

        <p className="frase-rodape">
          {t.footerQuote}
        </p>
      </div>

      {/* =======================
          COLUNA DIREITA — FORMULÁRIO (ZOHO EMBED)
      ======================== */}
      <div className="contato-formulario-coluna">
        <div className="contato-formulario-wrapper" style={{ padding: 0 }}>

          <iframe
            aria-label='Contato Penso Logo Creio - Capelão Nascente'
            frameBorder="0"
            style={{
              height: '1000px',
              width: '100%',
              border: 'none',
              backgroundColor: 'transparent'
            }}
            src='https://forms.zohopublic.com/nascentepensolo1/form/ContatoPensoLogoCreio/formperma/4wT1hWlSKKyn6vcNGdPsUoFPzZRsvQKMYKUYKSmuF1w'
            title="Formulário de Contato Zoho"
          ></iframe>

        </div>
      </div>
    </section>
  );
}
