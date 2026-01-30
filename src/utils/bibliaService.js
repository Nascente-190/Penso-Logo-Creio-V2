// src/utils/bibliaService.js
// Utilitário para leitura exclusiva do arquivo JSON da Bíblia NVI

export const bibliaService = {
  // Busca o arquivo JSON na pasta pública
  async carregar() {
    try {
      const response = await fetch('/data/biblia-safe.json');
      if (!response.ok) throw new Error('Falha ao acessar biblia-nvi.json');
      return await response.json();
    } catch (error) {
      console.error("Erro no carregamento da Bíblia:", error);
      return null;
    }
  },

  // Retorna a lista de nomes de livros e quantidade de capítulos
  listarLivros(dados) {
    if (!dados) return [];
    return dados.map(livro => ({
      name: livro.name,
      totalCapitulos: livro.chapters.length
    }));
  },

  // Extrai os versículos de um livro e capítulo específicos
  obterCapitulo(dados, nomeLivro, numeroCapitulo) {
    if (!dados) return [];
    const livro = dados.find(l => l.name === nomeLivro);
    if (!livro) return [];
    // O array de capítulos começa em 0, por isso subtraímos 1
    return livro.chapters[numeroCapitulo - 1] || [];
  }
};