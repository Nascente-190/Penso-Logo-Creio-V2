import React, { useState } from "react";

// Estilos globais e da página
import "../styles/animations.css";
import "../styles/contato.css";

import { useLanguage } from "../hooks/useLanguage.js";

export default function Contato() {
  const { language: idioma } = useLanguage();
  const [sending, setSending] = useState(false);

  // 🔗 Endpoint Cloud Run
  const ENDPOINT = "https://sendmail-5xwyfzmuuq-uc.a.run.app";

  // 📝 DICIONÁRIO
  const t = {
    pt: {
      title: "Contate-nos",
      mainQuote: "“Escrever é uma forma de oração. E, quando a oração nasce de um desabafo sincero, a alma respira e o espírito sussurra — inexprimível — aos ouvidos do Deus Eterno. Não há palavra verdadeira que Ele não escute: às vezes responde com o silêncio, outras, com alguém que te lê. Hoje, aqui estou eu, ao teu dispor. Capelão Nascente.”",
      emailLabel: "✉️ E-mail",
      footerQuote: "“Há abismos na alma que só a Graça preenche, e silêncios que só Deus compreende. Mas não caminhe só: partilhar o fardo é, muitas vezes, o segredo da cura. Escreva-me.”",
      formTitle: "Envie sua mensagem",
      namePlaceholder: "Seu nome",
      emailPlaceholder: "Seu e-mail",
      msgPlaceholder: "Sua mensagem",
      sendBtn: "Enviar",
      sendingBtn: "Enviando...",
      success: "Mensagem enviada com sucesso!",
      error: "Falha ao enviar: ",
      netError: "Erro de rede ao enviar a mensagem. Tente novamente."
    },
    en: {
      title: "Contact Us",
      mainQuote: "“Writing is a form of prayer. And when prayer is born from a sincere outburst, the soul breathes and the spirit whispers — inexpressible — to the ears of the Eternal God. There is no true word that He does not hear: sometimes He answers with silence, other times, with someone who reads you. Today, here I am, at your disposal. Chaplain Nascente.”",
      emailLabel: "✉️ E-mail",
      footerQuote: "“There are abysses in the soul that only Grace fills, and silences that only God understands. But do not walk alone: sharing the burden is often the secret of healing. Write to me.”",
      formTitle: "Send your message",
      namePlaceholder: "Your name",
      emailPlaceholder: "Your e-mail",
      msgPlaceholder: "Your message",
      sendBtn: "Send",
      sendingBtn: "Sending...",
      success: "Message sent successfully!",
      error: "Failed to send: ",
      netError: "Network error sending message. Please try again."
    }
  }[idioma];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const form = e.target;
    const formData = {
      nome: form.nome?.value || "",
      email: form.email?.value || "",
      mensagem: form.mensagem?.value || "",
    };

    try {
      const resp = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (resp.ok) {
        window.alert(t.success);
        form.reset();
      } else {
        let text;
        try {
          const j = await resp.json();
          text = j?.error || j?.message || resp.statusText;
        } catch {
          text = resp.statusText || "Erro desconhecido";
        }
        window.alert(t.error + text);
      }
    } catch (err) {
      console.error("Erro de rede ao enviar:", err);
      window.alert(t.netError);
    } finally {
      setSending(false);
    }
  };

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
          COLUNA DIREITA — FORMULÁRIO
      ======================== */}
      <div className="contato-formulario-coluna">
        <div className="contato-formulario-wrapper">

          <h2 className="formulario-titulo">{t.formTitle}</h2>

          <form onSubmit={handleSubmit} className="formulario-contato">
            <input
              type="text"
              name="nome"
              placeholder={t.namePlaceholder}
              className="contato-input"
              required
            />

            <input
              type="email"
              name="email"
              placeholder={t.emailPlaceholder}
              className="contato-input"
              required
            />

            <textarea
              name="mensagem"
              rows="5"
              placeholder={t.msgPlaceholder}
              className="contato-input contato-textarea"
              required
            ></textarea>

            {/* 🟡 EFEITO DE BOTÃO RESPIRANDO */}
            <button
              type="submit"
              className="contato-button pulse-gold"
              disabled={sending}
            >
              {sending ? t.sendingBtn : t.sendBtn}
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}
