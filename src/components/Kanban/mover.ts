export type KanbanCard = {
  id: string;
  /** Nome curto: aparece no cartão e identifica o botão de mover. */
  title: string;
  /** Id da coluna em que está. */
  column: string;
};

/**
 * Põe o cartão na coluna e na posição pedidas. A ordem do array é a ordem na tela.
 * `indice` conta os cartões da coluna de destino sem o próprio cartão.
 */
export function moverCartao<T extends KanbanCard>(
  cards: T[],
  id: string,
  column: string,
  indice: number
): T[] {
  const cartao = cards.find((c) => c.id === id);
  if (!cartao) return cards;

  const outros = cards.filter((c) => c.id !== id);
  const seguinte = outros.filter((c) => c.column === column)[indice];
  const posicao = seguinte ? outros.indexOf(seguinte) : outros.length;
  return outros.toSpliced(posicao, 0, { ...cartao, column });
}
