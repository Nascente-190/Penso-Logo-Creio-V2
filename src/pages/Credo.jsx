import React, { useEffect } from "react";
import "../styles/animations.css";
import "../styles/contato.css";

const secoes = [
  {
    latin: "Deus Excelsus et Propinquus",
    traducao: "Deus Altíssimo e Próximo",
    texto: `Creio em um só Deus, Pai todo-poderoso,
criador do céu e da terra,
de todas as coisas visíveis e invisíveis.`,
  },
  {
    latin: "Verbum Aeternum",
    traducao: "O Verbo Eterno",
    texto: `Creio em um só Senhor, Jesus Cristo,
o Verbo eterno que existia junto ao Pai antes de todos os séculos —
gerado da própria essência do Pai antes de toda criação,
não feito, não criado, não subordinado:
igual ao Pai em natureza, em glória e em eternidade.`,
  },
  {
    latin: "Verbum Incarnatum — Genitum, non Genitrix",
    traducao: "O Verbo Encarnado — O Gerado, não a Geradora",
    texto: `Por nós, e para nossa salvação, desceu dos céus;
e por obra do Espírito Santo
se encarnou no ventre de Maria —
matriz terrena, Christotokos, madre do Filho encarnado.
Não Theotokos: pois não foi o ventre que gerou a Deus,
mas o Verbo eterno que, ao ser nela concebido,
tornou-se o Deus encarnado — plenamente homem, plenamente Deus.
A ela cabe a honra devida a toda mãe;
a Ele, o louvor devido a todo ser.`,
  },
  {
    latin: "Mysterium Paschale",
    traducao: "O Mistério Pascal",
    texto: `Foi crucificado por nós sob Pôncio Pilatos;
padeceu, foi sepultado
e ressuscitou ao terceiro dia, conforme as Escrituras.`,
  },
  {
    latin: "Ascensio et Adventus",
    traducao: "Ascensão e Advento",
    texto: `Ascendeu aos céus e está sentado à direita do Pai.
De novo há de vir, em glória, para julgar os vivos e os mortos,
e o seu reino não terá fim.`,
  },
  {
    latin: "Spiritus Paracletus",
    traducao: "O Espírito Parácleto",
    texto: `Creio no Espírito Santo —
não o Pai, não o Filho, mas o mesmo Deus:
o Consolador enviado em nome de Cristo,
o Parácleto que permanece onde o Filho ascendeu;
que convence o mundo do pecado, da justiça e do juízo,
que guia a toda a verdade e intercede com gemidos inexprimíveis,
que distribui dons como quer, que santifica e sela os remidos,
que procede do Pai e do Filho,
e que, com o Pai e o Filho, é adorado e glorificado.
Ele falou pelos profetas — e continua falando pela Palavra.`,
  },
  {
    latin: "Scriptura Sacra et Inspirata",
    traducao: "A Escritura Sagrada e Inspirada",
    texto: `Creio nas Sagradas Escrituras como Palavra viva e inspirada de Deus,
dada por homens movidos pelo mesmo Espírito que as selou.
A verdadeira hermenêutica se faz como crítica literária de joelhos dobrados —
unindo fé e razão, texto e oração;
pois por mais fiel e plena que seja a exegese,
é impossível encaixotar Deus ou explicá-Lo por completo:
Ele sempre transborda toda tentativa humana de contê-Lo em sistemas.`,
  },
  {
    latin: "Ecclesia Sanctorum",
    traducao: "A Igreja dos Santos",
    texto: `Creio na Igreja de todos os santos —
não aprisionada em nome que homem algum tem direito de dar,
mas convocada pelo nome de Cristo,
sustentada pela Palavra, selada pelo Espírito;
una em essência, diversa em expressão,
santa pela graça — não pela perfeição —
católica no alcance e apostólica na missão.`,
  },
  {
    latin: "Unum Baptisma",
    traducao: "Um só Batismo",
    texto: `Confesso um só batismo pela água —
uno na graça, livre no modo —
para a remissão dos pecados.`,
  },
  {
    latin: "Spes Aeterna",
    traducao: "A Esperança Eterna",
    texto: `E espero a ressurreição dos mortos
e a vida do mundo que há de vir.`,
  },
];

const secoesConclusion = [
  {
    latin: "Unitas in Christo",
    traducao: "Unidade em Cristo",
    texto: `Rejeito toda divisão que ergue muros onde Cristo plantou portas —
seja pelo rito do batismo, seja pela escola hermenêutica,
seja pelo cânon litúrgico, pelo governo eclesiástico
ou por qualquer outra cerca humana levantada em nome do sagrado.
Onde há divisão por doutrina de homens, há soberba;
onde há soberba, a Igreja se fragmenta sem perceber que se fere a si mesma.`,
  },
  {
    latin: "Corpus Unum",
    traducao: "Um só Corpo",
    texto: `Creio, porém, numa Igreja una, unificada e justificada —
não pela sua excelência, mas pela graça que a funda;
imperfeita e honesta quanto à sua capacidade,
humilde diante do mistério que a convoca,
mas lúcida e inabalável quanto ao seu propósito e ao seu desígnio:
ser, no mundo, o corpo visível dAquele que é invisível,
a voz articulada do Verbo que não se cala,
a comunidade reunida pelo Espírito
até que o Filho volte e tudo seja consumado.`,
  },
];

export default function Credo() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section
      className="contato-section"
      style={{ minHeight: "80vh", display: "block", paddingTop: "120px", paddingBottom: "80px" }}
    >
      <div
        className="contato-texto-coluna"
        style={{ width: "100%", maxWidth: "760px", margin: "0 auto", border: "none" }}
      >
        <style>{`
          .credo-titulo {
            font-family: 'UnifrakturMaguntia', cursive;
            color: var(--color-gold);
            font-size: 1.6rem;
            text-align: center;
            margin-bottom: 6px;
            font-weight: 400;
            letter-spacing: 1px;
          }
          .credo-subtitulo {
            font-family: 'UnifrakturMaguntia', cursive;
            color: var(--color-gold);
            font-size: 1.6rem;
            text-align: center;
            font-weight: 400;
            letter-spacing: 1px;
            margin-bottom: 48px;
          }

          /* — PERGAMINHO — */
          .credo-pergaminho {
            position: relative;
            background: linear-gradient(
              170deg,
              rgba(38, 32, 18, 0.92) 0%,
              rgba(28, 24, 14, 0.95) 50%,
              rgba(38, 32, 18, 0.92) 100%
            );
            border: 1px solid rgba(212, 175, 55, 0.35);
            border-radius: 2px;
            padding: 64px 56px 56px;
            box-shadow:
              0 0 0 4px rgba(212, 175, 55, 0.04),
              0 0 60px rgba(212, 175, 55, 0.07),
              0 8px 48px rgba(0, 0, 0, 0.6),
              inset 0 0 80px rgba(0, 0, 0, 0.45),
              inset 0 0 24px rgba(212, 175, 55, 0.03);
          }
          .credo-pergaminho::before,
          .credo-pergaminho::after {
            content: "";
            position: absolute;
            width: 32px;
            height: 1px;
            background: rgba(212, 175, 55, 0.3);
          }
          .credo-pergaminho::before { top: 24px; left: 24px; }
          .credo-pergaminho::after  { bottom: 24px; right: 24px; }

          .credo-secao {
            margin-bottom: 36px;
          }
          @import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Cormorant+Garamond:wght@300;400;500&display=swap');

          .credo-latin {
            font-family: 'Cormorant Garamond', serif;
            font-size: 1.1rem;
            font-style: italic;
            color: rgba(212, 175, 55, 0.9);
            letter-spacing: 1.5px;
            text-align: center;
            margin-bottom: 8px;
          }
          .credo-paragrafo {
            font-family: 'Cormorant Garamond', serif;
            color: var(--color-text-light);
            font-size: 1.15rem;
            font-weight: 300;
            line-height: 2.4;
            letter-spacing: 1px;
            word-spacing: 3px;
            text-align: center;
            white-space: pre-line;
            font-style: normal;
            text-rendering: optimizeLegibility;
            -webkit-font-smoothing: antialiased;
          }
          .credo-divisor {
            border: none;
            border-top: 1px solid rgba(212, 175, 55, 0.2);
            margin: 48px auto;
            width: 50%;
          }
          .credo-amen {
            display: block;
            margin-top: 48px;
            font-family: var(--font-playfair);
            color: var(--color-gold);
            font-size: 1.5rem;
            font-weight: 700;
            letter-spacing: 3px;
            text-align: center;
          }
        `}</style>

        <h1 className="credo-titulo">Credo Apostólico</h1>
        <p className="credo-subtitulo">Penso Logo Creio</p>

        <div className="credo-pergaminho">

          {secoes.map(({ latin, traducao, texto }) => (
            <div className="credo-secao" key={latin}>
              <p className="credo-latin">{latin} <span style={{ opacity: 0.7 }}>({traducao})</span></p>
              <p className="credo-paragrafo">{texto}</p>
            </div>
          ))}

          <hr className="credo-divisor" />

          {secoesConclusion.map(({ latin, traducao, texto }) => (
            <div className="credo-secao" key={latin}>
              <p className="credo-latin">{latin} <span style={{ opacity: 0.7 }}>({traducao})</span></p>
              <p className="credo-paragrafo">{texto}</p>
            </div>
          ))}

          <span className="credo-amen">Amém.</span>

        </div>

      </div>
    </section>
  );
}
