# 07 — DESIGN SYSTEM E IDENTIDADE VISUAL

---

## 7.1 Filosofia Visual

O design do Penso Logo Creio é **litúrgico e contemporâneo** — evoca a solenidade de
uma catedral medieval iluminada a velas, mas com clareza e usabilidade modernas.

A escolha do **dourado sobre escuro** não é arbitrária:
- **Escuro:** contemplação, silêncio, profundidade — convida à meditação
- **Dourado:** nobreza, divindade, eternidade — remete ao ouro dos ícones sacros
- **Contraste:** clareza visual sem agressividade — texto fácil de ler por horas

---

## 7.2 Paleta de Cores

### Cores Principais

| Nome | Hex | Uso |
|------|-----|-----|
| Fundo Primário | `#010b0a` | Background geral do site |
| Fundo Secundário | `#050c0a` | Cards, seções alternadas |
| Dourado Principal | `#D4AF37` | Títulos, links, destaques |
| Dourado Claro | `#E8D5A8` | Variações de dourado |
| Dourado Brilhante | `#F5E3A1` | Hover, estados ativos |
| Texto Padrão | `#e8e8e8` | Corpo do texto |
| Texto Branco | `#ffffff` | Títulos em destaque |
| Verde Calendário | `#70AF1E` | Item especial do menu |

### Gradientes Utilizados

```css
/* Gradiente de fundo do header */
background: linear-gradient(180deg, #010b0a 0%, #050c0a 100%);

/* Gradiente do item Plano de Leitura */
background: linear-gradient(135deg,
  rgba(112,175,30,0.08),
  rgba(212,175,55,0.05));

/* Gradiente da linha ativa na navbar */
background: linear-gradient(90deg, transparent, #D4AF37, transparent);
```

---

## 7.3 Tipografia

### Fontes Utilizadas

| Fonte | Categoria | Uso |
|-------|-----------|-----|
| Playfair Display | Serif | Títulos principais, headings H1-H2 |
| Cormorant Garamond | Serif clássica | Navbar, citações, subtítulos |
| Inter | Sans-serif | Corpo de texto, labels de UI |
| Mile Heights | Display/Decorativa | Citações especiais |

### Escala Tipográfica Navbar
```css
font-size: 1.15rem;  /* desktop */
font-size: 1.05rem;  /* tablet ≤1024px */
font-size: 0.95rem;  /* mobile ≤768px */
```

### Efeito Glow em Texto
```css
/* Texto dourado padrão */
text-shadow: 0 0 8px rgba(212,175,55,0.4);

/* Texto dourado em hover/ativo */
text-shadow:
  0 0 12px rgba(255,255,255,0.9),
  0 0 20px rgba(212,175,55,0.7),
  0 0 35px rgba(212,175,55,0.4);
```

---

## 7.4 Componentes Visuais

### Cards de Conteúdo
- Background: gradiente escuro
- Borda: sutil em dourado semi-transparente
- Border-radius: arredondado (12-16px)
- Padding: generoso (24-32px)
- Hover: leve elevação (transform: translateY(-2px))
- Shadow: sombra dourada difusa

### Efeito Spotlight (Cards da Homepage)
- Mouse tracking: brilho circular segue o cursor
- Implementação: `mousemove` listener + CSS radial gradient
- Dá sensação de "foco de luz" sobre o card ao passar o mouse

### Botões de Ação
- Estilo ghost: borda dourada, fundo transparente
- Hover: preenche com dourado, texto escuro
- Transição: 200ms ease

### Cards de Versículo/Pensamento
- Citação em itálico serifado
- Referência em dourado pequeno
- Fundo levemente diferente do background principal

---

## 7.5 Animações e Transições

### Flipbook (Bíblia Sagrada)
```css
/* Simulação de virar página física */
animation: flipForward 400ms ease-in-out;
transform-origin: left center;
perspective: 1200px;
```

### Fade-in Escalonado (Listas de Cards)
- Cards aparecem um a um com delay
- Delay: 50-100ms entre cada card
- Duração: 300-400ms

### Ripple Effect (Navbar)
- Ao clicar em link: círculo que se expande a partir do clique
- Dura ~600ms, depois desaparece

### Hover do Instagram (Rodapé)
```css
transition: transform 0.3s ease, box-shadow 0.3s ease;
:hover {
  transform: scale(1.1) translateY(-3px);
  box-shadow: 0 8px 25px rgba(131,58,180,0.5);
}
```

### Glow Animation (Logo/Elementos Especiais)
```css
@keyframes pulseGlow {
  0%, 100% { text-shadow: 0 0 8px rgba(212,175,55,0.4); }
  50%       { text-shadow: 0 0 20px rgba(212,175,55,0.8); }
}
animation: pulseGlow 3s ease-in-out infinite;
```

---

## 7.6 Layout System

### Grid Editorial (Homilia, Estudos, Devocional Diária)
```
┌────────────────────────┬───────────────┐
│                        │               │
│   Conteúdo Principal   │  Índice       │
│   (70-75% da largura)  │  Bíblico      │
│                        │  (25-30%)     │
│                        │               │
└────────────────────────┴───────────────┘
```

### Layout Triplo (Estudos)
```
┌─────────────┬─────────────┬─────────────┐
│  Estudo     │  Termino-   │  Temas      │
│  Temático   │  logias     │  Contro-    │
│             │             │  versos     │
└─────────────┴─────────────┴─────────────┘
```

### Padrão Z (Homepage)
```
┌─────────────────────────────────────────┐
│  DEVOCIONAL (100%)                      │
└─────────────────────────────────────────┘
┌──────────────────────┐
│  MENSAGEM (65%)      │
└──────────────────────┘
                  ┌──────────────────────┐
                  │  ORAÇÃO (65%)        │
                  └──────────────────────┘
```

---

## 7.7 Breakpoints de Responsividade

```css
/* Tablet */
@media (max-width: 1024px) {
  /* Navbar: fonte menor, gap menor */
  /* Grid: 2 colunas → 1 coluna */
}

/* Mobile */
@media (max-width: 768px) {
  /* Navbar: fonte 0.95rem, gap mínimo */
  /* Grid: tudo em 1 coluna */
  /* Formulários: empilhados */
  /* Buttons: largura total */
}
```

---

## 7.8 Iconografia

- **Instagram:** gradiente rosa-roxo oficial (`#833AB4`, `#FD1D1D`, `#FCB045`)
- **Bandeiras:** emojis nativos (🇧🇷, 🇺🇸) para seletor de idioma
- **Emoji:** 📜 para item especial do calendário
- **Ícones de tipo:** variações por tipo de conteúdo (devocional, pastoral, oração)

---

## 7.9 Brasão / Identidade da Capelania

O rodapé exibe o **Brasão da Capelania Nascente** como marca registrada do ministério.
O logo combina elementos heráldicos com a identidade visual dourado/escuro do site.

---

## 7.10 Modo Escuro vs. Claro

O site opera **exclusivamente em modo escuro** — essa é a identidade.
A única exceção é o Plano de Leitura (`/calendario`) que oferece toggle dark/light
específico para facilitar a leitura prolongada de textos bíblicos.
