# 10 — SEO E PERFORMANCE

---

## 10.1 Estratégia de SEO

O Penso Logo Creio implementa SEO em múltiplas camadas para maximizar a
descoberta orgânica pelos motores de busca.

---

## 10.2 React Helmet — Títulos e Meta Dinâmicos (v52.0)

**Implementado na versão:** v52.0 (2026-02-21)

Cada página define seus próprios meta tags via React Helmet:

### Estrutura por Página

```jsx
// Exemplo: página Credo
<Helmet>
  <title>Credo Apostólico | Penso Logo Creio</title>
  <meta name="description" content="
    Declare sua fé com o Credo Apostólico — em latim,
    português e inglês. Teologia para a vida.
  " />
  <meta property="og:title" content="Credo Apostólico | Penso Logo Creio" />
  <meta property="og:description" content="..." />
  <meta property="og:url" content="https://pensologocreio.com.br/credo" />
</Helmet>
```

### Títulos Configurados

| Página | Title Tag |
|--------|-----------|
| Home | Penso Logo Creio — Teologia para a Vida |
| Homilia | Homilia \| Penso Logo Creio |
| Estudos | Estudos Teológicos \| Penso Logo Creio |
| Devocional Diária | Devocional Diária \| Penso Logo Creio |
| Temas da Vida | Temas da Vida \| Penso Logo Creio |
| Oração | Oração \| Penso Logo Creio |
| Bíblia Sagrada | Bíblia Sagrada \| Penso Logo Creio |
| Plano de Leitura | Plano de Leitura Bíblica \| Penso Logo Creio |
| Credo | Credo Apostólico \| Penso Logo Creio |
| Contato | Contato \| Penso Logo Creio |

---

## 10.3 Sitemap XML

**Arquivo:** `public/sitemap.xml`
**Atualizado em:** v52.0 (adicionada rota `/credo`)

O sitemap lista todas as rotas públicas com:
- `<loc>` URL canônica
- `<lastmod>` data de modificação
- `<changefreq>` frequência esperada de mudança
- `<priority>` prioridade de indexação (homepage = 1.0)

**Rotas incluídas no sitemap:**
```xml
<url><loc>https://pensologocreio.com.br/</loc></url>
<url><loc>https://pensologocreio.com.br/caminho-das-escrituras</loc></url>
<url><loc>https://pensologocreio.com.br/escadaria-do-conhecimento</loc></url>
<url><loc>https://pensologocreio.com.br/devocional-diaria</loc></url>
<url><loc>https://pensologocreio.com.br/temas-da-vida</loc></url>
<url><loc>https://pensologocreio.com.br/oracoes</loc></url>
<url><loc>https://pensologocreio.com.br/texto-biblico</loc></url>
<url><loc>https://pensologocreio.com.br/calendario</loc></url>
<url><loc>https://pensologocreio.com.br/credo</loc></url>
<url><loc>https://pensologocreio.com.br/contato</loc></url>
<url><loc>https://pensologocreio.com.br/privacidade</loc></url>
```

---

## 10.4 Palavras-Chave Orgânicas (Inferidas)

Com base no conteúdo do site, as principais palavras-chave alvo:

| Categoria | Palavras-Chave |
|-----------|---------------|
| Brand | "Penso Logo Creio", "Capelania Nascente" |
| Devocional | "devocional diária", "devocional bíblico", "devocional cristão" |
| Bíblia | "ler bíblia online", "bíblia sagrada online", "bíblia ACF" |
| Oração | "oração cristã", "oração por capítulo da bíblia" |
| Plano | "plano de leitura bíblica anual", "plano para ler a bíblia em 1 ano" |
| Temas | "versículos sobre ansiedade", "bíblia sobre depressão", "esperança bíblia" |
| Teologia | "estudo bíblico", "homilia", "teologia cristã" |
| Credo | "credo apostólico", "declaração de fé" |

---

## 10.5 Estratégia de Performance

### 5.1 Code Splitting (Lazy Loading)
```javascript
const Home = lazy(() => import('./pages/Home'));
const TextoBiblico = lazy(() => import('./pages/TextoBiblico'));
// ... todas as páginas
```
- Bundle inicial mínimo (~50-100KB)
- Cada página baixada sob demanda
- Suspense com `<Loading />` customizado

### 5.2 Caching de Arquivos JSON Grandes

Os dois maiores arquivos do site são as Bíblias:
- `pt_acf.json` — Bíblia completa PT (~2-5MB)
- `en_kjv.json` — Bíblia completa EN (~2-5MB)

**Estratégia:** IndexedDB para cache local:
```javascript
// Primeira visita: faz fetch + salva no IndexedDB
// Visitas seguintes: lê direto do IndexedDB (sem rede)
```

### 5.3 Cache In-Memory na Homepage
```javascript
// Evita re-fetch ao trocar idioma
const [rawData, setRawData] = useState(null);

// EF1: carrega 1x e mantém em memória
useEffect(() => {
  fetch('/data/biblia-posts.json')
    .then(r => r.json())
    .then(data => setRawData(data));
}, []);

// EF2: processa em memória ao mudar idioma
useEffect(() => {
  if (rawData) processAndDisplay(rawData, idioma);
}, [idioma, rawData]);
```

### 5.4 Formato de Imagens
- Todas as imagens em formato `.webp` (compressão superior ao JPEG/PNG)
- Menor tamanho → carregamento mais rápido

### 5.5 Vite Build
- Minificação automática de JS e CSS
- Tree-shaking (remove código não utilizado)
- Asset hashing (cache busting eficiente)

---

## 10.6 Métricas de Performance Esperadas

| Métrica | Estimativa |
|---------|-----------|
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.0s |
| Bundle inicial | ~100-200KB (gzipped) |
| Score Lighthouse (estimado) | 85-95 |

---

## 10.7 Infraestrutura

| Componente | Serviço |
|-----------|---------|
| Hosting frontend | (não identificado — provavelmente Vercel/Netlify) |
| CDN | Via hosting provider |
| Banco de dados | Firebase Firestore (Google Cloud) |
| Autenticação | Firebase Authentication |
| Formulário | Zoho Forms (SaaS) |
| Analytics | (não identificado) |
| DNS | (não identificado) |

---

## 10.8 Segurança

| Recurso | Implementação |
|---------|--------------|
| XSS Protection | DOMPurify em todo conteúdo Markdown |
| Admin Protection | Rota condicional `isAdmin` |
| HTTPS | Via hosting provider |
| Firebase Rules | (presumido — padrão Firebase) |
| Sem exposição de credenciais | Firebase SDK usa variáveis de ambiente |

---

## 10.9 Acessibilidade

| Elemento | Status |
|----------|--------|
| Contraste dourado/escuro | Alto contraste ✅ |
| Semântica HTML | Tags corretas (h1-h6, nav, main, footer) ✅ |
| Tamanho mínimo de toque | ≥44px em mobile ✅ |
| Scroll suave | `scroll-behavior: smooth` ✅ |
| Imagens alternativas | (a verificar) |
| ARIA labels | (a verificar) |
