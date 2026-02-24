import React, { useEffect } from "react";
import "../styles/animations.css";
import "../styles/contato.css";
import { useLanguage } from "../hooks/useLanguage.js";

const secoes = [
  {
    latin: "Deus Excelsus et Personalis",
    traducao: {
      pt: "Deus Altíssimo e Pessoal",
      en: "God Most High and Personal",
    },
    texto: {
      pt: `Creio em um só Deus, Deus unus et simplex,
eterno, imutável, infinito em majestade e perfeição;
o Pai onipotente, que criou todas as coisas ex nihilo,
nos céus e na terra, no visível e no invisível,
segundo o conselho eterno de sua vontade.
Afirmo que Ele é Deus excelsus, transcendente sobre toda criatura,
e, ao mesmo tempo, Deus personalis,
que fala, chama, governa e sustenta o universo
pela palavra do seu poder.
Este único Deus é Pai, Filho e Espírito Santo:
três Pessoas verdadeiras, homoousioi entre si,
distintas quanto à Pessoa, indivisas quanto à essência,
um só Deus bendito para sempre.`,
      en: `I believe in one God, God who is one and simple,
eternal, immutable, infinite in majesty and perfection;
the almighty Father, who created all things ex nihilo,
in the heavens and on earth, in the visible and the invisible,
according to the eternal counsel of His will.
I affirm that He is God excelsus, transcendent above all creation,
and, at the same time, God personalis,
who speaks, calls, governs and sustains the universe
by the word of His power.
This one God is Father, Son and Holy Spirit:
three true Persons, homoousioi with each other,
distinct as to Person, undivided as to essence,
one blessed God forever.`,
    },
  },
  {
    latin: "Verbum Aeternum",
    traducao: {
      pt: "O Verbo Eterno",
      en: "The Eternal Word",
    },
    texto: {
      pt: `Creio em um só Senhor, Jesus Cristo,
o Verbo eterno, gerado do Pai antes de todos os séculos;
Deus de Deus, Luz de Luz,
verdadeiramente Deus, não feito nem criado,
mas gerado, consubstancial (homoousios) ao Pai,
participando da mesma essência, da mesma glória
e da mesma eternidade daquele que o gera.
Afirmo que Ele é o princípio por meio do qual todas as coisas vieram a existir,
e que nada do que foi criado subsiste fora de sua Palavra.
Confesso que o Filho não é posterior ao Pai,
nem inferior, nem sujeito por natureza,
mas coeterno, coigual e co‑glorioso,
o mesmo Deus que o Pai é,
distinto apenas quanto à Pessoa,
um só quanto à substância divina.`,
      en: `I believe in one Lord, Jesus Christ,
the eternal Word, begotten of the Father before all ages;
God of God, Light of Light,
truly God, not made nor created,
but begotten, consubstantial (homoousios) to the Father,
sharing the same essence, the same glory
and the same eternity as the One who begets Him.
I affirm that He is the principle through whom all things came into being,
and that nothing that was created subsists outside His Word.
I confess that the Son is not posterior to the Father,
nor inferior, nor subject by nature,
but coeternal, coequal and co‑glorious,
the same God as the Father is,
distinct only as to Person,
one as to the divine substance.`,
    },
  },
  {
    latin: "Verbum Caro — Theotokos secundum Personam, Christotokos secundum Carnem",
    traducao: {
      pt: "O Verbo Encarnado — Portadora de Deus quanto à Pessoa, Mãe de Cristo quanto à carne",
      en: "The Incarnate Word — Bearer of God as to Person, Mother of Christ as to the Flesh",
    },
    texto: {
      pt: `Creio que o Verbo eterno, consubstancial ao Pai,
assumiu verdadeira humanidade sem deixar de ser verdadeiro Deus.
E confesso que, na plenitude dos tempos,
foi concebido pelo Espírito Santo e gerado de Maria,
que é Theotokos quanto à Pessoa que gerou —
pois aquele que dela nasceu é o próprio Filho eterno —
e Christotokos quanto ao modo de sua geração —
pois o que dela recebeu foi a carne, não a divindade.
Afirmo que o ventre não originou o Filho,
mas foi consagrado por Aquele que nele habitou;
e que Maria é bem‑aventurada por ter crido,
não venerada como fonte da graça.
Assim, o mesmo Cristo, perfeito em divindade e perfeito em humanidade,
unido em uma só Pessoa sem confusão nem divisão,
entrou no tempo sem perder a eternidade
e manifestou na história Aquele que é antes de todos os séculos.`,
      en: `I believe that the eternal Word, consubstantial to the Father,
assumed true humanity without ceasing to be true God.
And I confess that, in the fullness of time,
He was conceived by the Holy Spirit and born of Mary,
who is Theotokos as to the Person she bore —
for He who was born of her is the very eternal Son —
and Christotokos as to the manner of His birth —
for what she gave Him was flesh, not divinity.
I affirm that her womb did not originate the Son,
but was consecrated by the One who dwelt within it;
and that Mary is blessed for having believed,
not venerated as a source of grace.
Thus, the same Christ, perfect in divinity and perfect in humanity,
united in one Person without confusion or division,
entered time without losing eternity
and manifested in history the One who is before all ages.`,
    },
  },
  {
    latin: "Mysterium Paschale",
    traducao: {
      pt: "O Mistério Pascal",
      en: "The Paschal Mystery",
    },
    texto: {
      pt: `Creio que o mesmo Cristo, verdadeiro Deus e verdadeiro homem,
foi entregue por nós sob Pôncio Pilatos,
sofreu em sua humanidade aquilo que, em sua divindade, não podia sofrer,
foi crucificado, morto e sepultado segundo o desígnio eterno de Deus.
Confesso que Ele desceu às profundezas da morte
e, ao terceiro dia, ressuscitou corporalmente, secundum Scripturas,
triunfando sobre o pecado, a morte e o inferno,
como primícias daqueles que hão de ressurgir.
Afirmo que sua Páscoa é o centro da fé,
o eixo da história e o fundamento da nossa redenção.`,
      en: `I believe that the same Christ, true God and true man,
was delivered up for us under Pontius Pilate,
suffered in His humanity what, in His divinity, He could not suffer,
was crucified, died and was buried according to God's eternal design.
I confess that He descended into the depths of death
and, on the third day, rose bodily, secundum Scripturas,
triumphing over sin, death and hell,
as the firstfruits of those who shall rise.
I affirm that His Passover is the center of faith,
the axis of history and the foundation of our redemption.`,
    },
  },
  {
    latin: "Ascensio et Adventus",
    traducao: {
      pt: "Ascensão e Advento",
      en: "Ascension and Advent",
    },
    texto: {
      pt: `Creio que Cristo, após consumar a redenção,
ascendeu aos céus e foi exaltado à destra do Pai,
onde reina com autoridade soberana e intercede pelos seus.
Confesso que Ele voltará in gloria,
visível e triunfante, para julgar os vivos e os mortos,
restaurar todas as coisas e manifestar plenamente o seu Reino,
cujo domínio é eterno e cujo governo jamais terá fim.`,
      en: `I believe that Christ, after completing redemption,
ascended into heaven and was exalted at the right hand of the Father,
where He reigns with sovereign authority and intercedes for His own.
I confess that He will return in gloria,
visible and triumphant, to judge the living and the dead,
to restore all things and fully manifest His Kingdom,
whose dominion is eternal and whose rule shall never end.`,
    },
  },
  {
    latin: "Spiritus Paracletus",
    traducao: {
      pt: "O Espírito Parácleto",
      en: "The Spirit Paraclete",
    },
    texto: {
      pt: `Creio no Espírito Santo —
não o Pai, não o Filho, mas o mesmo Deus:
o Consolador enviado em nome de Cristo,
o Parácleto que permanece onde o Filho ascendeu;
que convence o mundo do pecado, da justiça e do juízo,
que guia a toda a verdade e intercede com gemidos inexprimíveis,
que distribui dons como quer, que santifica e sela os remidos,
que procede do Pai e do Filho,
e que, com o Pai e o Filho, é adorado e glorificado.
Ele falou pelos profetas — e continua falando pela Palavra.`,
      en: `I believe in the Holy Spirit —
not the Father, not the Son, but the same God:
the Comforter sent in the name of Christ,
the Paraclete who remains where the Son ascended;
who convicts the world of sin, righteousness and judgment,
who guides into all truth and intercedes with groans too deep for words,
who distributes gifts as He wills, who sanctifies and seals the redeemed,
who proceeds from the Father and the Son,
and who, with the Father and the Son, is worshiped and glorified.
He spoke through the prophets — and continues speaking through the Word.`,
    },
  },
  {
    latin: "Scriptura Sacra et Inspirata",
    traducao: {
      pt: "A Escritura Sagrada e Inspirada",
      en: "The Sacred and Inspired Scripture",
    },
    texto: {
      pt: `Creio que a Escritura é santa e inspirada,
não como objeto de domínio humano,
mas como testemunho vivo do Deus que fala.
Creio que a razão, quando ordenada à verdade,
não rivaliza com a fé, mas a serve e a esclarece;
e que as ciências, quando exercidas com humildade,
não ameaçam o sagrado, mas ampliam nossa capacidade de maravilhar‑se.
Confesso que nenhum método, por mais rigoroso,
é capaz de conter a plenitude daquele que se revela;
e que toda interpretação permanece submissa
ao Mistério que a precede e a excede.
Afirmo que a Escritura convoca tanto o intelecto quanto o coração,
e que, onde o estudo se une à adoração
e o pensamento se curva diante da glória,
a Igreja discerne com fidelidade
Aquele que se dá a conhecer sem jamais ser esgotado.`,
      en: `I believe that Scripture is holy and inspired,
not as an object of human mastery,
but as the living testimony of the God who speaks.
I believe that reason, when ordered toward truth,
does not rival faith, but serves and clarifies it;
and that the sciences, when exercised with humility,
do not threaten the sacred, but expand our capacity to marvel.
I confess that no method, however rigorous,
is capable of containing the fullness of the One who reveals Himself;
and that every interpretation remains subject
to the Mystery that precedes and exceeds it.
I affirm that Scripture summons both intellect and heart,
and that, where study is united with worship
and thought bows before glory,
the Church discerns with faithfulness
the One who makes Himself known without ever being exhausted.`,
    },
  },
  {
    latin: "Ecclesia Sanctorum",
    traducao: {
      pt: "A Igreja dos Santos",
      en: "The Church of the Saints",
    },
    texto: {
      pt: `Creio na Igreja de todos os santos —
homens e mulheres verdadeiramente pecadores,
mas justificados pelo Sangue do Cordeiro Pascal
e santificados pela presença do Espírito que a habita e conduz.
Creio que ela não se define por nomes que os homens lhe atribuem,
mas pelo nome de Cristo que a convoca;
não se sustenta por estruturas humanas,
mas pela Palavra que a funda e pelo Espírito que a sela.
Proclamo que é una em essência e diversa em expressão,
santa pela graça e não pela perfeição,
universal em seu alcance e apostólica em sua missão:
ser, em cada tempo e lugar, o povo chamado para testemunhar
o Reino que já veio e que ainda vem.`,
      en: `I believe in the Church of all the saints —
men and women who are truly sinners,
yet justified by the Blood of the Paschal Lamb
and sanctified by the presence of the Spirit who dwells and guides her.
I believe that she is not defined by names that men give her,
but by the name of Christ who summons her;
she does not sustain herself by human structures,
but by the Word that founds her and the Spirit that seals her.
I proclaim that she is one in essence and diverse in expression,
holy by grace and not by perfection,
universal in her reach and apostolic in her mission:
to be, in every time and place, the people called to witness
the Kingdom that has already come and is still coming.`,
    },
  },
  {
    latin: "Unum Baptisma",
    traducao: {
      pt: "Um só Batismo",
      en: "One Baptism",
    },
    texto: {
      pt: `Confesso um só batismo instituído por Cristo,
sinal e selo da graça soberana,
pelo qual Deus mesmo declara o que o homem não pode produzir:
união com Cristo, participação em sua morte e ressurreição,
e ingresso visível na comunidade dos eleitos.
Afirmo que ele é uno em essência,
não por uniformidade de rito,
mas porque procede do único Senhor que chama, purifica e incorpora.
E proclamo que, por este sacramento,
somos marcados para a remissão dos pecados
e confirmados na aliança eterna,
não por mérito humano,
mas pelo agir eficaz daquele que opera tudo segundo o conselho de sua vontade.`,
      en: `I confess one baptism instituted by Christ,
sign and seal of sovereign grace,
by which God Himself declares what man cannot produce:
union with Christ, participation in His death and resurrection,
and visible entry into the community of the elect.
I affirm that it is one in essence,
not by uniformity of rite,
but because it proceeds from the one Lord who calls, purifies and incorporates.
And I proclaim that, by this sacrament,
we are marked for the remission of sins
and confirmed in the eternal covenant,
not by human merit,
but by the efficacious action of the One who works all things
according to the counsel of His will.`,
    },
  },
  {
    latin: "Spes Aeterna",
    traducao: {
      pt: "A Esperança Eterna",
      en: "The Eternal Hope",
    },
    texto: {
      pt: `Creio na esperança que Deus mesmo prometeu
e que nenhum poder pode frustrar.
Confesso a ressurreição dos mortos,
quando Cristo, o Primeiro e o Último,
chamará à vida aqueles que lhe pertencem.
E aguardo o mundo que há de vir,
não como possibilidade,
mas como certeza firmada na fidelidade do Deus eterno,
em cuja presença toda criação será renovada
e toda história encontrará seu fim glorioso.`,
      en: `I believe in the hope that God Himself promised
and that no power can frustrate.
I confess the resurrection of the dead,
when Christ, the First and the Last,
will call to life those who belong to Him.
And I await the world to come,
not as a possibility,
but as a certainty grounded in the faithfulness of the eternal God,
in whose presence all creation will be renewed
and all history will find its glorious end.`,
    },
  },
];

const secoesConclusion = [
  {
    latin: "Unitas in Christo",
    traducao: {
      pt: "Unidade em Cristo",
      en: "Unity in Christ",
    },
    texto: {
      pt: `Rejeito toda divisão que ergue muros onde Cristo plantou portas —
seja pelo rito do batismo, seja pela escola hermenêutica,
seja pelo cânon litúrgico, pelo governo eclesiástico
ou por qualquer outra cerca humana levantada em nome do sagrado.
Onde há divisão por doutrina de homens, há soberba;
e onde a soberba se instala, o Corpo se fere.
Creio, porém, que a Igreja é una porque procede do único Senhor,
e que, reunida na Palavra e no Sacramento,
manifesta a comunhão que antecede nossos sistemas
e supera toda fronteira que não nasce do Evangelho.`,
      en: `I reject every division that erects walls where Christ planted doors —
whether by the rite of baptism, the hermeneutical school,
the liturgical canon, ecclesiastical government,
or any other human fence raised in the name of the sacred.
Where there is division by the doctrine of men, there is pride;
and where pride takes hold, the Body is wounded.
I believe, however, that the Church is one because she proceeds from the one Lord,
and that, gathered in the Word and Sacrament,
she manifests the communion that precedes our systems
and surpasses every boundary not born of the Gospel.`,
    },
  },
  {
    latin: "Corpus Unum",
    traducao: {
      pt: "Um só Corpo",
      en: "One Body",
    },
    texto: {
      pt: `Creio, porém, numa Igreja una, porque é chamada pelo único Senhor,
unificada não por seus méritos, mas porque é sustentada pela graça,
e justificada não por sua própria pureza, mas porque é santificada por Deus.
Reconheço que é imperfeita, mas afirmo que é vocacionada;
acolho que é frágil, mas confesso que recebeu autoridade.
E proclamo que seu propósito permanece inalterado:
ser, no mundo, o sinal visível dAquele que é invisível,
a presença histórica do Verbo que se fez carne,
a assembleia convocada pelo Espírito para viver a comunhão do Reino,
até que, na plenitude dos tempos, o Filho venha e tudo seja reconciliado.`,
      en: `I believe, however, in one Church, because she is called by the one Lord,
unified not by her own merits, but because she is sustained by grace,
and justified not by her own purity, but because she is sanctified by God.
I acknowledge that she is imperfect, but I affirm that she is called;
I accept that she is fragile, but I confess that she has received authority.
And I proclaim that her purpose remains unchanged:
to be, in the world, the visible sign of the One who is invisible,
the historical presence of the Word made flesh,
the assembly summoned by the Spirit to live the communion of the Kingdom,
until, in the fullness of time, the Son comes and all things are reconciled.`,
    },
  },
];

const ui = {
  pt: {
    titulo: "Credo Apostólico",
    subtitulo: "Penso Logo Creio",
    amen: "Amém.",
  },
  en: {
    titulo: "Apostles' Creed",
    subtitulo: "I Think, Therefore I Believe",
    amen: "Amen.",
  },
};

export default function Credo() {
  const { language: idioma } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const t = ui[idioma] || ui.pt;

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
          @import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');

          .credo-titulo {
            font-family: 'UnifrakturMaguntia', normal;
            color: var(--color-gold);
            font-size: 1.90rem;
            text-align: center;
            margin-bottom: 6px;
            font-weight: 400;
            letter-spacing: 1px;
          }
          .credo-subtitulo {
            font-family: 'UnifrakturMaguntia', cursive;
            color: var(--color-gold);
            font-size: 1.95rem;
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
            margin-bottom: 52px;
            padding-left: 18px;
            border-left: 2px solid rgba(212, 175, 55, 0.22);
          }
          .credo-label {
            font-family: 'Cormorant Garamond', serif;
            font-size: 1.95rem;
            font-style: italic;
            letter-spacing: 1.8px;
            color: rgba(212, 175, 55, 0.78);
            margin-bottom: 4px;
          }
          .credo-traducao-titulo {
            font-family: 'Cormorant Garamond', serif;
            font-size: 1.95rem;
            font-weight: 600;
            font-style: italic;
            color: rgba(212, 175, 55, 0.9);
            margin: 0 0 14px 0;
            line-height: 1.4;
          }
          .credo-paragrafo {
            font-family: 'Cormorant Garamond', serif;
            color: rgba(232, 222, 204, 0.93);
            font-size: 1.26rem;
            font-weight: 400;
            line-height: 1.95;
            letter-spacing: 0.15px;
            text-align: justify;
            white-space: pre-line;
            font-style: normal;
            text-rendering: optimizeLegibility;
            -webkit-font-smoothing: antialiased;
          }
          .credo-divisor {
            border: none;
            border-top: 1px solid rgba(212, 175, 55, 0.2);
            margin: 56px auto;
            width: 40%;
          }
          .credo-amen {
            display: block;
            margin-top: 52px;
            font-family: var(--font-playfair);
            color: var(--color-gold);
            font-size: 1.5rem;
            font-weight: 700;
            letter-spacing: 3px;
            text-align: center;
          }
        `}</style>

        <h1 className="credo-titulo">{t.titulo}</h1>
        <p className="credo-subtitulo">{t.subtitulo}</p>

        <div className="credo-pergaminho">

          {secoes.map(({ latin, traducao, texto }) => (
            <div className="credo-secao" key={latin}>
              <p className="credo-label">{latin}</p>
              <h3 className="credo-traducao-titulo">{traducao[idioma]}</h3>
              <p className="credo-paragrafo">{texto[idioma]}</p>
            </div>
          ))}

          <hr className="credo-divisor" />

          {secoesConclusion.map(({ latin, traducao, texto }) => (
            <div className="credo-secao" key={latin}>
              <p className="credo-label">{latin}</p>
              <h3 className="credo-traducao-titulo">{traducao[idioma]}</h3>
              <p className="credo-paragrafo">{texto[idioma]}</p>
            </div>
          ))}

          <span className="credo-amen">{t.amen}</span>

        </div>

      </div>
    </section>
  );
}
