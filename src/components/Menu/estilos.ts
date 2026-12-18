// Aparência comum ao DropdownMenu, ContextMenu e Menubar.
// O item em destaque (teclado ou mouse) usa o fundo azul cheio: o azul-claro suave
// ficaria quase invisível sobre o fundo branco (≈1,1:1) para quem navega pelo teclado.

export const menuEstilos = {
  conteudo:
    'z-50 max-h-(--radix-popper-available-height) min-w-48 overflow-y-auto rounded-campo border border-contorno-suave bg-superficie p-1 text-conteudo shadow-media dark:border-contorno data-[state=open]:animate-surgir motion-reduce:animate-none',
  item: 'group relative flex min-h-10 cursor-pointer items-center gap-2 rounded-[6px] px-3 py-2 text-apoio outline-none select-none data-highlighted:bg-marca data-highlighted:text-sobre-marca data-disabled:cursor-not-allowed data-disabled:opacity-50',
  /** Ação destrutiva: texto vermelho, destaque vermelho */
  perigo: 'text-erro data-highlighted:bg-perigo data-highlighted:text-sobre-marca',
  /** Itens com caixa de seleção ou rádio: espaço à esquerda para o indicador */
  comIndicador: 'pl-9',
  indicador: 'absolute left-3 inline-flex size-4 items-center justify-center',
  rotulo: 'px-3 pt-2 pb-1 text-legenda font-semibold text-conteudo-sec',
  separador: 'mx-1 my-1 h-px bg-contorno-suave',
  atalho:
    'ml-auto pl-4 text-legenda tracking-wide text-conteudo-sec group-data-highlighted:text-sobre-marca',
  subGatilho: 'data-[state=open]:bg-superficie-alt'
} as const;
