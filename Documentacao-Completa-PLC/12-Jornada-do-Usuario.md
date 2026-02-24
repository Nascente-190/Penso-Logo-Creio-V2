# 12 — JORNADA DO USUÁRIO

---

## 12.1 Perfis de Usuário

### Perfil 1 — O Devoto Diário
*Visita o site toda manhã para sua devoção.*
- Acessa a Home → lê os 3 conteúdos do dia
- Abre a Devocional completa → lê e reflete
- Clica na Oração → ora
- Sai para o dia

### Perfil 2 — O Estudante de Teologia
*Busca aprofundamento em passagens específicas.*
- Vai direto para Estudos ou Homilia
- Usa o índice bíblico para selecionar livro/capítulo
- Lê Estudo Temático, Terminologias e Temas Controversos
- Alterna entre PT e EN para comparar traduções

### Perfil 3 — O Leitor Sistemático
*Quer ler a Bíblia completa de forma organizada.*
- Usa o Plano de Leitura Anual
- Acompanha o cronograma diário
- Lê o texto completo na aba Leitura
- Anota reflexões no Bloco de Anotações

### Perfil 4 — O Usuário em Crise
*Passa por momento difícil e busca suporte pastoral.*
- Vai para Temas da Vida
- Clica no tema que o toca (ex: "Ansiedade", "Luto", "Medo")
- Lê vários conteúdos relacionados
- Pode escrever para o ministério via Contato

### Perfil 5 — O Usuário Bilíngue
*Acessa o site em inglês.*
- Clica no botão 🇺🇸 ao entrar
- Navega com toda a interface em inglês
- Lê a Bíblia na versão KJV
- Acessa o Credo em inglês

---

## 12.2 Fluxo Completo — Usuário Novo

```
1. Chega ao site (pensologocreio.com.br)
   ↓
2. Vê a Hero Section com título e subtítulo
   ↓
3. Scroll → Versículo e Pensamento do Dia
   (interage com efeito Spotlight)
   ↓
4. Scroll → 3 cards em padrão Z
   "Hoje é [livro X, capítulo Y]"
   ↓
5. Clica no card de Devocional
   → Post.jsx abre o artigo completo
   → Lê o conteúdo
   → Clica "← Voltar" → volta para a Home
   ↓
6. Explora o menu de navegação
   → Descobre Homilia, Estudos, Temas da Vida
   ↓
7. Clica em "Temas da Vida"
   → Vê os 20 chips de temas
   → Clica num tema relevante
   → Lê conteúdos
   ↓
8. Descobre o Plano de Leitura (item verde ★)
   → Seleciona plano de 1 ano
   → Vê o cronograma
   → Lê o capítulo do dia
   ↓
9. Roda até o rodapé
   → Clica no Instagram
   → Política de Privacidade
   ↓
10. Retorna no dia seguinte (3 conteúdos novos!)
```

---

## 12.3 Fluxo de Leitura Bíblica

```
Usuário acessa /texto-biblico
         ↓
Dropdown: seleciona categoria (ex: "Evangelhos")
         ↓
Dropdown: seleciona livro (ex: "João")
         ↓
Dropdown: seleciona capítulo (ex: "3")
         ↓
Animação flipbook → texto carrega
         ↓
Lê os versículos (dois a dois em colunas)
         ↓
Setas ← → para navegar entre capítulos
(ou swipe no mobile)
         ↓
Botão "↑ Voltar ao topo" após scroll longo
         ↓
Muda idioma com 🇧🇷/🇺🇸 → mesmo capítulo, outra versão (ACF/KJV)
```

---

## 12.4 Fluxo do Plano de Leitura

```
Usuário acessa /calendario
         ↓
Primeira visita: seleciona plano (1, 2 ou 3 anos)
         ↓
Aba "Cronograma" → grid de todos os dias
Dia atual destacado / dias anteriores marcados
         ↓
Clica num dia → aba "Leitura" abre automaticamente
         ↓
Texto dos capítulos do dia aparece
         ↓
Lê os capítulos (botão cópia disponível)
         ↓
Aba "Bloco de Anotações" → escreve reflexões
Personaliza cor de fundo e texto
         ↓
Fecha o site → localStorage salva tudo
         ↓
Amanhã: abre o site → próximo dia disponível
Progresso preservado
```

---

## 12.5 Fluxo de Temas da Vida

```
Usuário passa por momento de ansiedade
         ↓
Acessa /temas-da-vida
         ↓
Vê os 20 chips de temas
Clica em "Ansiedade"
         ↓
URL vai para /temas-da-vida/ansiedade
(pode ser compartilhado por WhatsApp, e-mail, etc.)
         ↓
Grid mostra TODOS os conteúdos sobre ansiedade
(devocionais + orações de vários capítulos)
         ↓
Aplica filtro "Oração" → apenas orações
Aplica filtro "Novo Testamento" → apenas NT
         ↓
Clica numa oração → Post.jsx abre completo
         ↓
Ora com o texto
         ↓
Botão "← Voltar" → retorna ao grid filtrado
```

---

## 12.6 Fluxo de Contato / Pedido de Oração

```
Usuário quer pedir oração
         ↓
Clica em "Contato" no menu (último item, direita)
         ↓
Vê citação inspiracional + e-mail do capelão
         ↓
Preenche formulário Zoho:
- Nome
- E-mail
- Mensagem (pedido de oração)
         ↓
Clica "Enviar"
         ↓
Mensagem vai para o Zoho (equipe pastoral recebe)
         ↓
(Alternativa) Escreve diretamente para:
nascente@pensologocreio.com.br
```

---

## 12.7 Fluxo do Credo

```
Usuário acessa /credo
         ↓
Vê o cabeçalho: "Credo Apostólico"
         ↓
Scroll pela página:
- Seção 1: Deus Excelsus et Personalis
  [latim → português/inglês → explicação]
- Seção 2: Verbum Aeternum...
  [continua pelas 11 seções]
         ↓
Muda idioma → texto muda para EN
         ↓
Lê, medita, declara em voz alta
```

---

## 12.8 Matriz de Recursos por Dispositivo

| Recurso | Desktop | Tablet | Mobile |
|---------|---------|--------|--------|
| Layout completo | ✅ | ✅ | ✅ (adaptado) |
| Swipe na Bíblia | — | ✅ | ✅ |
| Navbar completa | ✅ | ✅ (compacta) | ✅ (menor) |
| Padrão Z | ✅ | ✅ | ✅ (empilhado) |
| Grid 3 colunas | ✅ | 2 colunas | 1 coluna |
| Formulário Contato | ✅ | ✅ | ✅ (empilhado) |
| Botão idioma | ✅ | ✅ | ✅ |
| Flipbook Bíblia | ✅ | ✅ | ✅ |
| Plano de Leitura | ✅ | ✅ | ✅ |

---

## 12.9 Pontos de Retenção (Engajamento)

Os elementos que fazem o usuário voltar ao site:

1. **Conteúdo diário novo às 1h** — razão para visitar todo dia
2. **Plano de Leitura com progresso** — compromisso contínuo
3. **Instagram** — comunidade e conteúdo fora do site
4. **Profundidade do conteúdo** — 7 perspectivas por capítulo
5. **20 temas de vida** — pertinência ao momento atual do usuário
6. **Bilingue** — alcance da diáspora brasileira e leitores EN

---

## 12.10 Próximas Funcionalidades Planejadas

Com base nas referências encontradas no código:

| Funcionalidade | Status | Impacto |
|---------------|--------|---------|
| Cadastro de usuários | Planejado | Sincronização cross-device do plano |
| Sincronização em nuvem | Planejado | Progresso salvo no servidor |
| (outras funcionalidades) | A confirmar | — |

> *Nota: o site atualmente não exige cadastro. O progresso do plano de leitura*
> *fica apenas no localStorage do navegador do usuário.*
