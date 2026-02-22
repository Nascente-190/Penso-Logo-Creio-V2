// src/pages/CalendarioNovo.jsx
// Versão v54 — Fixes: Schedule Interactivity (Click to Open) & Staggered Animations
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../components/Calendario.css";
import planoAnualBase from "../data/plans/plano_anual.json";
import { bibliaService } from "../utils/bibliaService";
import { loadTodosBiblia } from "../utils/loadTodosBiblia";
import { useLanguage } from "../hooks/useLanguage.js";

// --- HELPERS (Same as before) ---
const gerarCronogramaDinamico = (duracaoMeses) => {
  const todosCapitulos = [];
  planoAnualBase.forEach(dia => dia.chapters.forEach(cap => todosCapitulos.push(cap)));

  let totalDias = 365;
  if (duracaoMeses === 24) totalDias = 730;
  if (duracaoMeses === 39) totalDias = 1185;

  const capsPorDia = todosCapitulos.length / totalDias;
  const novoPlano = [];
  let capIndex = 0;

  for (let d = 1; d <= totalDias; d++) {
    const metaIndex = Math.floor(d * capsPorDia);
    const qtdHoje = metaIndex - capIndex;
    const chaptersHoje = [];
    for (let i = 0; i < qtdHoje; i++) {
      if (todosCapitulos[capIndex]) {
        chaptersHoje.push(todosCapitulos[capIndex]);
        capIndex++;
      }
    }
    if (chaptersHoje.length > 0) novoPlano.push({ day: d, chapters: chaptersHoje });
  }
  return { plano: novoPlano, totalDias };
};

const mapTipoToConfig = (tipo) => {
  const t = tipo ? tipo.toLowerCase() : "";
  if (t.includes('devocional')) return 'devocional';
  if (t.includes('pastoral') || t.includes('mensagem')) return 'pastoral';
  if (t.includes('estudo')) return 'estudo';
  if (t.includes('pregacao') || t.includes('homiletica') || t.includes('exposicao')) return 'pregacao';
  if (t.includes('complexo') || t.includes('controverso')) return 'complexos';
  if (t.includes('terminologia') || t.includes('chave')) return 'terminologias';
  if (t.includes('oracao')) return 'oracao';
  return 'outros';
};

const getOrdemTipo = (tipo) => {
  const configKey = mapTipoToConfig(tipo);
  const ordem = {
    'pregacao': 1, 'pastoral': 2, 'devocional': 3, 'estudo': 4,
    'terminologias': 5, 'complexos': 6, 'oracao': 7, 'outros': 99
  };
  return ordem[configKey] || 99;
};

const normalizarTexto = (str) => {
  if (!str) return "";
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
};

const extractEnglishTitle = (html) => {
  if (!html) return null;
  // Tenta extrair o primeiro H2 ou H3 que geralmente contém o título real no inglês
  const match = html.match(/<h[23]>(?:<strong>)?(?:<em>)?(.*?)(?:<\/em>)?(?:<\/strong>)?<\/h[23]>/i);
  if (match && match[1]) {
    return match[1].replace(/<\/?[^>]+(>|$)/g, "").trim(); // Remove tags extras
  }
  return null;
};

const PALETA_CORES_BG = ['#ffffff', '#fdfbf7', '#fff8e1', '#f3e5f5', '#e8f5e9', '#e3f2fd', '#ffebee', '#2c2c2c', '#1e1e1e', '#fff0f5', '#e0f7fa', '#f1f8e9', '#fff3e0', '#eceff1'];
const PALETA_CORES_TEXT = ['#2c2c2c', '#555555', '#D4AF37', '#8e44ad', '#c0392b', '#27ae60', '#2980b9', '#ffffff', '#e0e0e0', '#000000', '#1a237e', '#b71c1c', '#004d40', '#4a148c'];

export default function CalendarioNovo() {
  const { language: idioma, toggleLanguage } = useLanguage();
  const navigate = useNavigate();

  // 📝 DICIONÁRIO DE TRADUÇÃO
  const t = {
    pt: {
      tabs: { reading: "Leitura", schedule: "Cronograma", notes: "Bloco de Anotações" },
      day: "Dia",
      title: "Sagradas Escrituras",
      preferences: "Preferências",
      choosePlan: "📖 Escolher Plano de Leitura",
      lightMode: "☀️ Modo Claro",
      darkMode: "🌙 Modo Escuro",
      reset: "🗑️ Resetar Tudo",
      customizePlan: "Personalizar Plano",
      welcome: "Boas Vindas",
      welcomeDesc: "Configure seu plano de leitura bíblica anual.",
      start: "INICIAR JORNADA",
      save: "SALVAR ALTERAÇÕES",
      complementary: "LEITURA COMPLEMENTAR",
      prevDay: "← Dia Anterior",
      nextDay: "Próximo Dia →",
      toggleLabel: "English",
      copy: "✂️ Copiar",
      verses: "Versículos",
      verse: "Versículo",
      readNow: "Ler agora",
      untitled: "Postagem sem título",
      sola: "Sola Scriptura."
    },
    en: {
      tabs: { reading: "Reading", schedule: "Schedule", notes: "Notepad" },
      day: "Day",
      title: "Holy Scriptures",
      preferences: "Preferences",
      choosePlan: "📖 Choose Reading Plan",
      lightMode: "☀️ Light Mode",
      darkMode: "🌙 Dark Mode",
      reset: "🗑️ Reset All",
      customizePlan: "Customize Plan",
      welcome: "Welcome",
      welcomeDesc: "Configure your annual Bible reading plan.",
      start: "START JOURNEY",
      save: "SAVE CHANGES",
      complementary: "COMPLEMENTARY READING",
      prevDay: "← Previous Day",
      nextDay: "Next Day →",
      toggleLabel: "Português",
      copy: "✂️ Copy",
      verses: "Verses",
      verse: "Verse",
      readNow: "Read now",
      untitled: "Untitled Post",
      sola: "Sola Scriptura."
    }
  };

  const text = t[idioma];

  // --- STATE ---
  const [planoAtivo, setPlanoAtivo] = useState(() => {
    const saved = localStorage.getItem("plano_v45");
    return saved ? JSON.parse(saved) : null;
  });

  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("plano_theme") === 'dark');
  const [notas, setNotas] = useState(() => localStorage.getItem("plano_notes") || "");

  const [noteBgColor, setNoteBgColor] = useState(() => {
    const saved = localStorage.getItem("plano_colors");
    return saved ? JSON.parse(saved).bg : "#ffffff";
  });
  const [noteTextColor, setNoteTextColor] = useState(() => {
    const saved = localStorage.getItem("plano_colors");
    return saved ? JSON.parse(saved).text : "#2c2c2c";
  });

  const [activeTab, setActiveTab] = useState('hoje');
  const [showSettings, setShowSettings] = useState(false);
  const [showNoteColors, setShowNoteColors] = useState(false);
  const [forceSetup, setForceSetup] = useState(!planoAtivo);
  const [showEditPlan, setShowEditPlan] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Sincronizado");

  const [duracaoPlano, setDuracaoPlano] = useState(12);
  const [config, setConfig] = useState({
    devocional: false, pastoral: false, estudo: false, pregacao: false,
    complexos: false, terminologias: false, oracao: true, biblia: true
  });
  const [dataInicio, setDataInicio] = useState(new Date().toISOString().split('T')[0]);

  const [bibliaDados, setBibliaDados] = useState(null);
  const [postsExtras, setPostsExtras] = useState([]);

  const [expanded, setExpanded] = useState({});

  const [selectedVerses, setSelectedVerses] = useState([]);
  const editorRef = useRef(null);

  // --- EFFECTS ---
  useEffect(() => {
    bibliaService.carregar().then(setBibliaDados);
    loadTodosBiblia().then(setPostsExtras);

    if (planoAtivo) {
      setDuracaoPlano(planoAtivo.duracao || 12);
      setConfig(prev => ({ ...prev, ...planoAtivo.config }));
      setDataInicio(planoAtivo.inicio);
      setForceSetup(false);
    } else {
      setForceSetup(true);
    }
  }, [planoAtivo]);



  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.style.backgroundColor = noteBgColor;
      editorRef.current.style.color = noteTextColor;
      if (editorRef.current.innerHTML !== notas) editorRef.current.innerHTML = notas;
    }
  }, [noteBgColor, noteTextColor, activeTab]);

  // --- ACTIONS ---
  const toggleTheme = () => {
    const novo = !darkMode;
    setDarkMode(novo);
    localStorage.setItem("plano_theme", novo ? 'dark' : 'light');
    setShowSettings(false);
  };

  const mudarCorBg = (cor) => {
    setNoteBgColor(cor);
    localStorage.setItem("plano_colors", JSON.stringify({ bg: cor, text: noteTextColor }));
  };
  const mudarCorTexto = (cor) => {
    setNoteTextColor(cor);
    localStorage.setItem("plano_colors", JSON.stringify({ bg: noteBgColor, text: cor }));
  };

  const criarPlano = () => {
    const { plano, totalDias } = gerarCronogramaDinamico(duracaoPlano);
    const novo = { inicio: dataInicio, config: config, diaAtual: 1, progresso: [], totalDias, cronograma: plano, duracao: duracaoPlano };
    setPlanoAtivo(novo);
    localStorage.setItem("plano_v45", JSON.stringify(novo));
    setForceSetup(false);
  };

  const atualizarPlanoExistente = () => {
    // Regeneração total do cronograma
    const { plano, totalDias } = gerarCronogramaDinamico(duracaoPlano);
    const novo = {
      ...planoAtivo,
      config: config,
      duracao: duracaoPlano,
      totalDias: totalDias,
      cronograma: plano // Atualização crítica
    };
    setPlanoAtivo(novo);
    localStorage.setItem("plano_v45", JSON.stringify(novo));
    setShowEditPlan(false);
    setShowSettings(false);
    alert("✅ Jornada & Cronograma Sincronizados!");
  };

  const resetarPlano = () => {
    setShowSettings(false);
    setShowEditPlan(false);
    setTimeout(() => {
      if (window.confirm("ATENÇÃO: Isso apagará todo o seu progresso de leitura.\n\nDeseja realmente reiniciar o plano do zero?")) {
        localStorage.removeItem("plano_v45");
        localStorage.removeItem("plano_expanded");
        setPlanoAtivo(null);
        setForceSetup(true);
        setExpanded({});
        window.scrollTo(0, 0);
      }
    }, 100);
  };

  const salvarProgresso = (update) => {
    const novo = { ...planoAtivo, ...update };
    setPlanoAtivo(novo);
    localStorage.setItem("plano_v45", JSON.stringify(novo));
  };

  // Ação de Navegação Rápida (Schedule Click)
  const navegarParaDia = (dia) => {
    salvarProgresso({ diaAtual: dia });
    setActiveTab('hoje'); // Pulo do Gato: Muda a aba
    window.scrollTo(0, 0); // Sobe pro topo
  };

  const downloadNotas = () => {
    const blob = new Blob([notas], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anotacoes-bloco-${new Date().toISOString().split('T')[0]}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getVersiculos = (livro, cap) => bibliaService.obterCapitulo(bibliaDados, livro, cap);

  const getExtrasDia = (livro, cap) => {
    const filtrados = postsExtras.filter(p => {
      if (!p.livro || !p.capitulo) return false;
      const livroNormalizado = normalizarTexto(livro);
      const pLivroNormalizado = normalizarTexto(p.livro);
      const matchLivro = pLivroNormalizado === livroNormalizado;
      const matchCap = parseInt(p.capitulo) === cap;
      if (!matchLivro || !matchCap) return false;
      const tipoKey = mapTipoToConfig(p.tipo);
      return config[tipoKey];
    });
    return filtrados.sort((a, b) => getOrdemTipo(a.tipo) - getOrdemTipo(b.tipo));
  };

  const toggleVerseSelection = (livro, cap, idx, texto) => {
    const id = `${livro}-${cap}-${idx}`;
    const obj = { id, livro, cap, versiculo: idx + 1, texto };
    setSelectedVerses(prev => {
      const exists = prev.find(p => p.id === id);
      if (exists) return prev.filter(p => p.id !== id);
      return [...prev, obj].sort((a, b) => {
        if (a.livro !== b.livro) return 0; // Simplificação
        if (a.cap !== b.cap) return a.cap - b.cap;
        return a.versiculo - b.versiculo;
      });
    });
  };

  const copySelection = () => {
    if (selectedVerses.length === 0) return;
    const groupText = selectedVerses.map(v => `"${v.texto}"`).join(" ");
    const first = selectedVerses[0];
    const last = selectedVerses[selectedVerses.length - 1];
    const ref = `${first.livro} ${first.cap}:${first.versiculo}${last.versiculo !== first.versiculo ? '-' + last.versiculo : ''}`;
    const finalString = `${groupText}\n\n(${ref}) — © Almeida Corrigida Fiel`;
    navigator.clipboard.writeText(finalString).then(() => {
      alert("✅ Cópia Realizada!\n\n" + finalString);
      setSelectedVerses([]);
    });
  };

  const ConfigForm = ({ isEdit }) => (
    <div style={{ textAlign: 'left' }}>

      <div style={{ marginBottom: '30px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '15px', color: 'var(--cal-accent)', fontSize: '1.1rem' }}>Ritmo da Jornada:</label>
        <div className="cal-duration-grid">
          {[
            { m: 12, title: '1 Ano', desc: 'Leitura Intensiva (4 caps/dia)' },
            { m: 24, title: '2 Anos', desc: 'Equilibrado (2 caps/dia)' },
            { m: 39, title: '3 Anos+', desc: 'Profundo (1 cap/dia)' }
          ].map(opt => (
            <div key={opt.m} className={`cal-duration-option ${duracaoPlano === opt.m ? 'selected' : ''}`} onClick={() => setDuracaoPlano(opt.m)}>
              <span className="cal-duration-title">{opt.title}</span>
              <span className="cal-duration-desc">{opt.desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '15px', color: 'var(--cal-accent)', fontSize: '1.1rem' }}>Conteúdos de Apoio:</label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={config.pregacao} onChange={() => setConfig(p => ({ ...p, pregacao: !p.pregacao }))} style={{ transform: 'scale(1.2)' }} /> Pregação Técnica</label>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={config.pastoral} onChange={() => setConfig(p => ({ ...p, pastoral: !p.pastoral }))} style={{ transform: 'scale(1.2)' }} /> Mensagem Pastoral</label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={config.devocional} onChange={() => setConfig(p => ({ ...p, devocional: !p.devocional }))} style={{ transform: 'scale(1.2)' }} /> Devocional</label>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={config.estudo} onChange={() => setConfig(p => ({ ...p, estudo: !p.estudo }))} style={{ transform: 'scale(1.2)' }} /> Estudo Temático</label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={config.terminologias} onChange={() => setConfig(p => ({ ...p, terminologias: !p.terminologias }))} style={{ transform: 'scale(1.2)' }} /> Terminologias</label>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }}><input type="checkbox" checked={config.complexos} onChange={() => setConfig(p => ({ ...p, complexos: !p.complexos }))} style={{ transform: 'scale(1.2)' }} /> Pontos Complexos</label>
          </div>

          <div style={{ borderTop: '1px solid var(--cal-border)', paddingTop: '15px' }}>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'center', fontWeight: 'bold', color: 'var(--cal-accent)', cursor: 'pointer' }}><input type="checkbox" checked={config.oracao} onChange={() => setConfig(p => ({ ...p, oracao: !p.oracao }))} style={{ transform: 'scale(1.2)' }} /> Oração Específica</label>
          </div>
        </div>
      </div>

      <button onClick={isEdit ? atualizarPlanoExistente : criarPlano} className="cal-menu-btn-primary" style={{ width: '100%', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}>
        {isEdit ? 'SALVAR ALTERAÇÕES' : 'INICIAR JORNADA'}
      </button>
    </div>
  );

  return (
    <div className="cal-container" data-theme={darkMode ? 'dark' : 'light'}>
      <Helmet>
        <title>Plano de Leitura Bíblica | Penso Logo Creio</title>
        <meta name="description" content="Plano de leitura bíblica anual com calendário mensal. Leia a Bíblia completa em 12, 24 ou 39 meses. Penso Logo Creio." />
      </Helmet>
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL (Top Right) */}
      {/* 🌍 BOTÃO DE IDIOMA GLOBAL (Top Right) - REMOVIDO POIS JÁ EXISTE NO LAYOUT */}

      <div className="cal-wrapper">

        {/* --- SETTINGS MENU --- */}
        <div className="cal-settings-btn" onClick={() => setShowSettings(!showSettings)}>⚙️</div>
        {showSettings && (
          <div className="cal-settings-menu">
            <h4 style={{ marginBottom: '20px', color: 'var(--cal-accent)', fontFamily: 'Playfair Display', textAlign: 'center', fontSize: '1.2rem' }}>Preferências</h4>
            {!forceSetup && (
              <button onClick={() => { setShowEditPlan(true); setShowSettings(false) }} className="cal-menu-btn cal-menu-btn-primary" style={{ marginBottom: '15px', fontSize: '1.1rem' }}>
                📖 Escolher Plano de Leitura
              </button>
            )}
            <button onClick={toggleTheme} className="cal-menu-btn" style={{ marginBottom: '15px' }}>
              {darkMode ? '☀️ Modo Claro' : '🌙 Modo Escuro'}
            </button>
            {!forceSetup && (
              <>
                <div className="cal-settings-divider"></div>
                <button onClick={resetarPlano} className="cal-menu-btn cal-menu-btn-danger">🗑️ Resetar Tudo</button>
              </>
            )}
          </div>
        )}

        {/* --- REST OF THE COMPONENT --- */}
        {showEditPlan && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, backdropFilter: 'blur(8px)' }}>
            <div className="cal-card cal-animate-enter" style={{ width: '90%', maxWidth: '700px', maxHeight: '90vh', overflowY: 'auto', position: 'relative', border: '1px solid var(--cal-accent)' }}>
              <button onClick={() => setShowEditPlan(false)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', fontSize: '2rem', color: 'var(--cal-text-sec)', cursor: 'pointer', lineHeight: 0 }}>×</button>
              <h2 className="cal-title" style={{ fontSize: '2rem', marginBottom: '30px' }}>Personalizar Plano</h2>
              <ConfigForm isEdit={true} />
            </div>
          </div>
        )}

        <div className={`cal-floating-action ${selectedVerses.length > 0 ? 'visible' : ''}`} onClick={copySelection}>
          <span>✂️ Copiar {selectedVerses.length > 0 ? (selectedVerses.length > 1 ? `${selectedVerses.length} Versículos` : 'Versículo') : ''}</span>
        </div>

        {forceSetup ? (
          <div className="cal-card cal-animate-enter">
            <h1 className="cal-title" style={{ fontSize: '2.5rem' }}>Boas Vindas</h1>
            <p style={{ textAlign: 'center', marginBottom: '30px', color: 'var(--cal-text-sec)' }}>Configure seu plano de leitura bíblica anual.</p>
            <ConfigForm isEdit={false} />
          </div>
        ) : (
          <div>
            <div className="cal-tabs">
              <button className={`cal-tab ${activeTab === 'hoje' ? 'active' : ''}`} onClick={() => setActiveTab('hoje')}>{text.tabs.reading}</button>
              <button className={`cal-tab ${activeTab === 'cronograma' ? 'active' : ''}`} onClick={() => setActiveTab('cronograma')}>{text.tabs.schedule}</button>
              <button className={`cal-tab ${activeTab === 'bloco_notas' ? 'active' : ''}`} onClick={() => setActiveTab('bloco_notas')}>{text.tabs.notes}</button>
            </div>

            {activeTab === 'hoje' && planoAtivo && (
              <div className="cal-animate-enter">
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                  <span style={{ background: 'var(--cal-accent)', color: '#111', padding: '6px 18px', borderRadius: '15px', fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{text.day} {planoAtivo.diaAtual}</span>
                  <h2 className="cal-title" style={{ marginTop: '20px', fontSize: '2.5rem' }}>{text.title}</h2>

                  {/* Toggle de Idioma REMOVIDO (Substituído pelo Global) */}
                </div>

                {planoAtivo.cronograma.find(d => d.day === planoAtivo.diaAtual)?.chapters.map((cap, i) => {
                  const key = `${cap.book_name}-${cap.chapter}`;
                  const extras = getExtrasDia(cap.book_name, cap.chapter);
                  const isOpen = expanded[key];

                  return (
                    <div key={i} style={{ marginBottom: '60px' }}>
                      {/* HEADER DO CAPITULO */}
                      <div className="cal-chapter-header" onClick={() => setExpanded(p => ({ ...p, [key]: !p[key] }))}>
                        <span style={{ fontFamily: 'Playfair Display', fontSize: '1.4rem', fontWeight: '600' }}>
                          📖 {cap.book_name} <span style={{ color: 'var(--cal-accent)', fontSize: '1.6rem' }}>{cap.chapter}</span>
                        </span>
                        <span style={{ fontSize: '1.5rem', opacity: 0.5 }}>{isOpen ? '−' : '+'}</span>
                      </div>

                      {isOpen && (
                        <div className="cal-reading-grid">
                          {/* SELEÇÃO BÍBLIA */}
                          <div className="cal-bible-column cal-card">
                            <div className="cal-biblical-text">
                              {getVersiculos(cap.book_name, cap.chapter).map((v, k) => {
                                // Handle both string (legacy safety) and object formats
                                const texto = typeof v === 'string' ? v : (idioma === 'pt' ? v.text : v.text_en || v.text);
                                const vId = `${cap.book_name}-${cap.chapter}-${k}`;
                                const isSelected = selectedVerses.some(s => s.id === vId);

                                return (
                                  <span key={k} className={`cal-verse ${isSelected ? 'selected' : ''}`} onClick={() => toggleVerseSelection(cap.book_name, cap.chapter, k, texto)}>
                                    <sup className="cal-verse-num">{k + 1}</sup>{texto}
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                          {/* EXTRAS - SIDEBAR */}
                          <div className="cal-extras-column">
                            <h3 className="cal-extras-header">{text.complementary}</h3>
                            {extras.length === 0 && (
                              <div style={{ padding: '20px', textAlign: 'center', color: 'var(--cal-text-sec)', fontStyle: 'italic', border: '1px dashed var(--cal-border)', borderRadius: '12px' }}>
                                {text.sola}
                              </div>
                            )}
                            {extras.map((ex, k) => {
                              // Tradução do Título
                              let displayTitle = ex.titulo || text.untitled;
                              if (idioma === 'en') {
                                if (ex.titulo_en) {
                                  displayTitle = ex.titulo_en;
                                } else {
                                  // Fallback: Tenta extrair do HTML se disponível (já que o JSON tem content EN mas titulo PT)
                                  const enTitle = extractEnglishTitle(ex.html);
                                  if (enTitle) displayTitle = enTitle;
                                }
                              }

                              // Tradução do Tipo
                              let displayTipo = ex.tipo.replace(/-/g, ' ');
                              if (idioma === 'en') {
                                const tipoMap = {
                                  'devocional': 'Devotional',
                                  'oracao': 'Prayer',
                                  'mensagem pastoral': 'Pastoral Message',
                                  'estudo tematico': 'Thematic Study',
                                  'pregacao tecnica': 'Technical Preaching'
                                };
                                displayTipo = tipoMap[displayTipo] || displayTipo;
                              }

                              return (
                                <div key={k} className="cal-content-card" onClick={() => navigate(`/artigo/${ex.slug}`, { state: { from: '/calendario' } })}>
                                  <div className="cal-content-tag">{displayTipo}</div>
                                  <div className="cal-content-title">{displayTitle}</div>
                                  <div className="cal-read-btn">
                                    {text.readNow} &rarr;
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                <div style={{ display: 'flex', gap: '15px', marginTop: '50px' }}>
                  <button onClick={() => salvarProgresso({ diaAtual: Math.max(1, planoAtivo.diaAtual - 1) })} className="cal-tab active" style={{ flex: 1 }}>{text.prevDay}</button>
                  <button onClick={() => {
                    const novos = [...new Set([...planoAtivo.progresso, planoAtivo.diaAtual])];
                    salvarProgresso({ diaAtual: Math.min(planoAtivo.totalDias, planoAtivo.diaAtual + 1), progresso: novos });
                    setExpanded({});
                    window.scrollTo(0, 0);
                  }} className="cal-tab active" style={{ flex: 1 }}>{text.nextDay}</button>
                </div>
              </div>
            )}

            {/* --- CRONOGRAMA GRID RENOVADO --- */}
            {activeTab === 'cronograma' && (
              <div className="cal-card cal-animate-enter">
                <div className="cal-schedule-grid">
                  {planoAtivo.cronograma.map((dia, index) => {
                    const done = planoAtivo.progresso.includes(dia.day);
                    const current = dia.day === planoAtivo.diaAtual;
                    const caps = dia.chapters;
                    const desc = caps.length > 0 ? `${caps[0].book_name} ${caps[0].chapter}${caps.length > 1 ? '...' + caps[caps.length - 1].chapter : ''}` : 'Descanso';

                    return (
                      <div
                        key={dia.day}
                        className={`cal-day-card ${current ? 'current' : ''} ${done ? 'done' : ''}`}
                        onClick={() => navegarParaDia(dia.day)}
                        style={{ animationDelay: `${index * 5}ms` }}
                      >
                        <div className="cal-day-number">Dia {dia.day}</div>
                        <div className="cal-day-desc">{desc}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* BLOCO NOTAS */}
            {activeTab === 'bloco_notas' && (
              <div className="cal-card cal-animate-enter">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h2 className="cal-title" style={{ textAlign: 'left', margin: 0 }}>Bloco de Anotações</h2>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => setShowNoteColors(!showNoteColors)} style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--cal-text)', border: '1px solid var(--cal-border)', padding: '10px 15px', borderRadius: '30px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 'bold' }}>🎨 Aparência</button>
                    <button onClick={downloadNotas} style={{ background: 'var(--cal-accent)', color: '#111', border: 'none', padding: '10px 25px', borderRadius: '30px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 'bold', boxShadow: '0 4px 15px var(--cal-accent-glow)' }}>💾 SALVAR</button>
                  </div>
                </div>

                {/* APARÊNCIA DRAWER */}
                {showNoteColors && (
                  <div className="cal-animate-enter" style={{ marginBottom: '20px', padding: '20px', border: '1px solid var(--cal-border)', borderRadius: '12px', background: 'rgba(0,0,0,0.1)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 'bold', display: 'block', marginBottom: '8px', textTransform: 'uppercase', opacity: 0.7, color: 'var(--cal-text)' }}>Papel (Fundo)</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(28px, 1fr))', gap: '5px' }}>
                          {PALETA_CORES_BG.map(c => (
                            <div key={c} onClick={() => mudarCorBg(c)} style={{ width: '100%', aspectRatio: '1', borderRadius: '4px', background: c, border: '1px solid #555', cursor: 'pointer', boxShadow: noteBgColor === c ? '0 0 0 2px var(--cal-accent)' : 'none' }} />
                          ))}
                          <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--cal-border)', borderRadius: '4px' }}>
                            + <input type="color" value={noteBgColor} onChange={e => mudarCorBg(e.target.value)} style={{ width: '0', height: '0', visibility: 'hidden' }} />
                          </label>
                        </div>
                      </div>
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 'bold', display: 'block', marginBottom: '8px', textTransform: 'uppercase', opacity: 0.7, color: 'var(--cal-text)' }}>Tinta (Texto)</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(28px, 1fr))', gap: '5px' }}>
                          {PALETA_CORES_TEXT.map(c => (
                            <div key={c} onClick={() => mudarCorTexto(c)} style={{ width: '100%', aspectRatio: '1', borderRadius: '4px', background: c, border: '1px solid #555', cursor: 'pointer', boxShadow: noteTextColor === c ? '0 0 0 2px var(--cal-accent)' : 'none' }} />
                          ))}
                          <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--cal-border)', borderRadius: '4px' }}>
                            + <input type="color" value={noteTextColor} onChange={e => mudarCorTexto(e.target.value)} style={{ width: '0', height: '0', visibility: 'hidden' }} />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="cal-toolbar">
                  <button onClick={() => document.execCommand('bold')} style={{ padding: '5px 12px', cursor: 'pointer' }}><b>B</b></button>
                  <button onClick={() => document.execCommand('italic')} style={{ padding: '5px 12px', cursor: 'pointer' }}><i>I</i></button>
                  <button onClick={() => document.execCommand('underline')} style={{ padding: '5px 12px', cursor: 'pointer' }}><u>U</u></button>
                  <span style={{ marginLeft: 'auto', fontSize: '0.8rem', color: '#4caf50', fontWeight: 'bold' }}>{saveStatus}</span>
                </div>
                <div ref={editorRef} className="cal-editor" contentEditable suppressContentEditableWarning={true} onInput={e => {
                  setNotas(e.target.innerHTML);
                  localStorage.setItem("plano_notes", e.target.innerHTML);
                  setSaveStatus("Salvando...");
                  setTimeout(() => setSaveStatus("Salvo ✓"), 1000);
                }} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}