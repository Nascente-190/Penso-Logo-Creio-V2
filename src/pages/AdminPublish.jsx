// src/pages/AdminPublish.jsx
import React, { useState, useRef, useEffect } from "react";
import { carregarFirestore } from "../modules/admin/carregarFirestore.js";
import { parseFrontmatter } from "../utils/markdownProcessor.js";

// Carregamento instantâneo (8.323 arquivos na RAM)
const globHome = import.meta.glob("../content/home/*.md", { eager: true, query: "?raw", import: "default" });
const globBiblia = import.meta.glob("../content/biblia/**/*.md", { eager: true, query: "?raw", import: "default" });

function gerarHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0; 
  }
  return hash.toString();
}

export default function AdminPublish() {
  const [log, setLog] = useState([]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [countEditados, setCountEditados] = useState(0);
  const logEndRef = useRef(null);

  useEffect(() => {
    if (logEndRef.current) logEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [log]);

  async function sincronizar() {
    if (isPublishing) return;
    setIsPublishing(true);
    setCountEditados(0);
    setLog(["🔍 Analisando biblioteca para detectar edições..."]);
    
    const todos = { ...globHome, ...globBiblia };
    const caminhos = Object.keys(todos);
    let novos = 0;

    try {
      const fb = await carregarFirestore();

      for (const path of caminhos) {
        const raw = todos[path];
        const { data, content } = parseFrontmatter(raw);

        if (data.slug && data.titulo) {
          const hashLocal = gerarHash(raw);
          const ref = fb.doc(fb.collection(fb.db, "publicacoes"), data.slug);
          
          // SINCRONISMO DIFERENCIAL
          const snap = await fb.getDoc(ref);
          
          // Só publica se o arquivo for novo ou o conteúdo (hash) mudou
          if (!snap.exists() || snap.data().hash !== hashLocal) {
            await fb.setDoc(ref, { 
              ...data, 
              texto: content, 
              hash: hashLocal,
              modificadoEm: new Date().toISOString() 
            }, { merge: true });

            novos++;
            setCountEditados(novos);
            setLog(prev => [...prev, `✨ PUBLICADO: ${data.slug}`]);
          }
        }
      }
      setLog(prev => [...prev, `🏁 Sincronismo concluído. ${novos} atualizações feitas.`]);
    } catch (err) {
      setLog(prev => [...prev, `❌ ERRO: ${err.message}`]);
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <section className="h-screen flex flex-col bg-[#010b0a] text-[#D4AF37] p-10 overflow-hidden font-serif">
      <div className="flex justify-between items-center mb-10 border-b border-[#D4AF37]/30 pb-6">
        <h1 className="text-4xl">Sincronismo Diferencial PLC</h1>
        <button 
          onClick={sincronizar} 
          disabled={isPublishing}
          className={`px-12 py-4 rounded border border-[#D4AF37] font-bold text-lg transition-all ${
            isPublishing ? 'opacity-20 cursor-not-allowed' : 'hover:bg-[#D4AF37] hover:text-black'
          }`}
        >
          {isPublishing ? "PROCESSANDO..." : "SINCRONIZAR AGORA"}
        </button>
      </div>

      <div className="mb-8">
        <div className="inline-block p-6 bg-white/5 border border-white/10 rounded-xl">
          <span className="text-xs uppercase opacity-40 block mb-1">Arquivos Alterados</span>
          <div className="text-5xl font-bold font-mono">{countEditados}</div>
        </div>
      </div>

      <div className="flex-1 bg-black/40 border border-[#D4AF37]/10 rounded-xl p-6 font-mono text-sm overflow-y-auto">
        {log.length <= 1 ? (
          <div className="opacity-20 italic">// O log mostrará apenas as suas edições reais...</div>
        ) : (
          log.map((l, i) => <div key={i} className="mb-2 pb-1 border-b border-white/5">{l}</div>)
        )}
        <div ref={logEndRef} />
      </div>
    </section>
  );
}