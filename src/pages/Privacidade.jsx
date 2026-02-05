import React, { useEffect } from "react";
import "../styles/animations.css";
import "../styles/contato.css"; // Reutilizando a base de estilo do contato (dark/gold)

export default function Privacidade() {

    // Rola para o topo ao abrir
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="contato-section" style={{ minHeight: "80vh", display: "block", paddingTop: "120px", paddingBottom: "80px" }}>
            <div className="contato-texto-coluna" style={{ width: "100%", maxWidth: "900px", margin: "0 auto", border: "none" }}>

                <h1 className="contato-titulo" style={{ textAlign: "center", marginBottom: "60px" }}>
                    Compromisso de Privacidade
                </h1>

                <style>{`
          .privacidade-texto h2 {
            color: var(--color-gold);
            font-family: var(--font-playfair);
            font-size: 1.8rem;
            margin-top: 40px;
            margin-bottom: 20px;
          }
          .privacidade-texto p {
            color: var(--color-text-light);
            font-family: var(--font-sans);
            font-size: 1.1rem;
            line-height: 1.8;
            margin-bottom: 24px;
            text-align: justify;
          }
          .privacidade-texto ul {
            list-style: disc;
            margin-left: 24px;
            margin-bottom: 24px;
            color: var(--color-text-light);
          }
           .privacidade-texto li {
            margin-bottom: 12px;
            line-height: 1.6;
          }
        `}</style>

                <div className="privacidade-texto">
                    <h2>1. Introdução</h2>
                    <p>
                        No Penso Logo Creio, tratamos seus dados com o mesmo zelo com que tratamos o conteúdo sagrado aqui exposto. Esta política não é apenas uma obrigação legal, é um pacto de confiança entre nós e nossos leitores.
                    </p>

                    <h2>2. O Que Coletamos (A Verdade)</h2>
                    <p>
                        Nossa plataforma coleta o mínimo necessário de informações para garantir a melhor experiência de leitura e comunicação:
                    </p>
                    <ul>
                        <li><strong>Contato Direto:</strong> Ao utilizar nosso formulário de contato, solicitamos apenas seu Nome, E-mail e Mensagem. Esses dados têm o fim exclusivo de permitir que o Capelão Nascente leia e responda às suas dúvidas ou pedidos de oração. Não criamos listas de publicidade não solicitada (spam).</li>
                        <li><strong>Métricas de Navegação (Cookies):</strong> Utilizamos o serviço do <em>Google Analytics</em> para compreender estatisticamente quais devocionais, temas e capítulos são mais edificantes para nossos leitores. Esses dados são processados de forma anônima e agregada (ex: identificamos que "100 pessoas leram o Salmo 23", mas não identificamos individualmente quem são essas pessoas).</li>
                    </ul>

                    <h2>3. Como Protegemos</h2>
                    <p>
                        A segurança é um pilar fundamental. Seus dados de contato trafegam por canais seguros e criptografados. Utilizamos tecnologia de ponta para garantir que suas informações não sejam compartilhadas, vendidas ou alugadas para terceiros. O silêncio e a discrição pastoral se estendem à proteção de sua identidade digital.
                    </p>

                    <h2>4. Seus Direitos</h2>
                    <p>
                        Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), você detém a titularidade sobre seus dados. Isso significa que você tem o direito de solicitar, a qualquer momento, a confirmação, correção ou exclusão de seu e-mail de nossos registros. Para exercer esse direito, basta entrar em contato através do nosso formulário oficial.
                    </p>

                    <p style={{ marginTop: "60px", textAlign: "center", fontStyle: "italic", opacity: 0.8 }}>
                        "Nossa missão é espalhar a Palavra, não seus dados."<br />
                        <strong>© 2026 Capelania Nascente</strong>
                    </p>

                </div>

            </div>
        </section>
    );
}
