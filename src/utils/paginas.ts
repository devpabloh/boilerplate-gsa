/**
 * Números a mostrar na paginação, com '…' nos saltos. Sempre mostra a primeira, a última
 * e `vizinhas` páginas de cada lado da atual, e mantém a quantidade de itens fixa
 * para os botões não mudarem de lugar ao navegar.
 * paginas(6, 20) → [1, '…', 5, 6, 7, '…', 20]
 */
export function paginas(atual: number, total: number, vizinhas = 1): (number | '…')[] {
  const tamanho = vizinhas * 2 + 5; // primeira, última, atual, vizinhas e dois '…'
  if (total <= tamanho) return Array.from({ length: total }, (_, i) => i + 1);

  const intervalo = (de: number, ate: number) =>
    Array.from({ length: ate - de + 1 }, (_, i) => de + i);
  const pertoDoInicio = atual <= vizinhas + 3;
  const pertoDoFim = atual >= total - vizinhas - 2;

  if (pertoDoInicio) return [...intervalo(1, tamanho - 2), '…', total];
  if (pertoDoFim) return [1, '…', ...intervalo(total - tamanho + 3, total)];
  return [1, '…', ...intervalo(atual - vizinhas, atual + vizinhas), '…', total];
}
