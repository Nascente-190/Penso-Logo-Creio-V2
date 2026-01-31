import React from "react";
import { useLanguage } from "../hooks/useLanguage.js";

export default function Footer() {
  const { language: idioma } = useLanguage();

  const text = {
    pt: {
      copyright: "© 2025 Capelania Nascente. Todos os direitos reservados.",
      dev: "Desenvolvido com fé e razão — Penso Logo Creio",
      terms: "Obra protegida por direitos autorais (Lei 9.610/98). É proibida a reprodução total ou parcial do conteúdo e da estrutura deste site sem autorização expressa. © 2026 Penso Logo Creio.",
      privacy: "Política de Privacidade"
    },
    en: {
      copyright: "© 2025 Capelania Nascente. All rights reserved.",
      dev: "Developed with faith and reason — I Think, Therefore I Believe",
      terms: "Work protected by copyright (Brazilian Law 9.610/98). Total or partial reproduction of the content and structure of this site without express authorization is prohibited. © 2026 I Think, Therefore I Believe.",
      privacy: "Privacy Policy"
    }
  }[idioma];

  const brasao = "/assets/ass-brasao-cpl-nascente.webp";
  const backgroundTemplate =
    "/assets/Template Verde espelhado Listas brancas verticais 300 DPI.webp";

  return (
    <footer
      className="relative z-20 py-4 border-t border-[#D4AF37]/20 group overflow-hidden"
      style={{
        backgroundImage: `url("${backgroundTemplate}")`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(circle at center, rgba(212,175,55,0.25), transparent 70%)",
          animation: "moverLuz 6s ease-in-out infinite",
        }}
      ></div>

      <div className="container mx-auto px-6 flex flex-col items-center text-center gap-10 relative z-10 w-full py-8">

        {/* 1. BRASÃO (Topo) */}
        <div className="flex-shrink-0">
          <img
            src={brasao}
            alt="Brasão Capelania Nascente"
            className="h-20 transition-transform duration-700 ease-in-out group-hover:scale-105"
            style={{
              filter: "drop-shadow(0 0 15px rgba(212,175,55,0.4))",
            }}
          />
        </div>

        {/* 2. TEXTOS PRINCIPAIS (Copyright) */}
        <div className="flex flex-col items-center space-y-2">
          <p
            className="text-sm font-medium tracking-wide"
            style={{
              color: "#E8E8E8",
              textShadow: "0 0 6px #D4AF37",
            }}
          >
            {text.copyright}
          </p>
          <p
            className="text-xs italic opacity-80"
            style={{
              color: "#bebebe",
            }}
          >
            {text.dev}
          </p>
        </div>

        {/* 3. SETOR LEGAL (Separado dos títulos) */}
        <div className="flex flex-col items-center space-y-4 pt-6 border-t border-[#D4AF37]/20 w-full max-w-lg mt-4">
          <p
            className="text-[11px] opacity-90 leading-relaxed font-light"
            style={{
              color: "#cccccc", // Mais claro para leitura
            }}
          >
            {text.terms}
          </p>

          <div className="py-2"> {/* Container extra para respiro */}
            <a href="/privacidade" className="text-sm font-bold text-[#D4AF37] hover:text-white transition-colors border-b border-[#D4AF37]/40 pb-1 hover:border-[#D4AF37]">
              {text.privacy}
            </a>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes moverLuz {
          0% {
            transform: translate(-20%, -20%) scale(1);
            opacity: 0.4;
          }
          50% {
            transform: translate(20%, 20%) scale(1.35);
            opacity: 0.7;
          }
          100% {
            transform: translate(-20%, -20%) scale(1);
            opacity: 0.4;
          }
        }

        footer:hover img {
          filter: drop-shadow(0 0 18px rgba(212,175,55,0.8));
        }
      `}</style>
    </footer>
  );
}
