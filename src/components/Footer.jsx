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

        {/* 2.5 REDES SOCIAIS (Instagram Profile) */}
        <div className="py-12 my-8"> {/* SALTO DUPLO: Muito espaço antes e depois */}
          <a
            href="https://www.instagram.com/pensologocreio.capelaonascente/"
            target="_blank"
            rel="noopener noreferrer"
            title={idioma === 'en' ? "Follow us on Instagram" : "Siga-nos no Instagram"}
            className="flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 group/insta shadow-lg hover:shadow-xl hover:-translate-y-1"
            style={{
              background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="white"
              className="group-hover/insta:scale-110 transition-transform duration-300"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            <span className="text-white text-sm font-bold tracking-widest uppercase text-shadow-sm">
              {idioma === 'en' ? "Instagram" : "Instagram"}
            </span>
          </a>
        </div>

        {/* 3. SETOR LEGAL (Separado dos títulos) */}
        <div className="flex flex-col items-center space-y-6 pt-10 border-t border-[#D4AF37]/20 w-full max-w-lg mt-10">
          <p
            className="text-[11px] opacity-90 leading-relaxed font-light mb-4"
            style={{
              color: "#cccccc",
            }}
          >
            {text.terms}
          </p>

          <div className="py-4 pb-8"> {/* Mais respiro para o link e margem inferior extra */}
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
