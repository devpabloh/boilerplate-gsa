/** Tira acentos e caixa para comparar textos: "Manutenção" → "manutencao". */
export function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');
}
