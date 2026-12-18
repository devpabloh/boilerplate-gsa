/**
 * O cmdk chama scrollIntoView() no item destacado, até ao montar, e isso rola a página
 * inteira até a lista. Aqui o elemento passa a rolar só a lista em volta dele.
 */
export function rolarSoNaLista(el: HTMLElement | null) {
  if (!el) return;
  el.scrollIntoView = () => {
    const lista = el.closest('[cmdk-list]');
    if (!lista) return;
    const folga = 8;
    const item = el.getBoundingClientRect();
    const area = lista.getBoundingClientRect();
    if (item.top < area.top + folga) lista.scrollTop -= area.top + folga - item.top;
    else if (item.bottom > area.bottom - folga)
      lista.scrollTop += item.bottom - (area.bottom - folga);
  };
}
