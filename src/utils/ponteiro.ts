/** Guarda a posição do mouse dentro do elemento em --x e --y (0% a 100%), para o CSS usar. */
export function seguirPonteiro(el: HTMLElement, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect();
  const x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
  const y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
  el.style.setProperty('--x', `${x * 100}%`);
  el.style.setProperty('--y', `${y * 100}%`);
  return { x, y };
}
