import { useRef } from 'react';
import { Link } from 'react-router';
import type { LucideIcon } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Tooltip } from '@/components/Tooltip';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/utils/cn';

// Barra de atalhos com ícones que crescem perto do mouse. No toque não há tooltip, então o
// nome aparece embaixo do ícone. Use de 3 a 5 itens: com mais, os nomes não cabem no celular.

export type DockItem = {
  label: string;
  icon: LucideIcon;
  /** Item da tela atual. */
  active?: boolean;
} & (
  | { /** Navega: vira link. */ to: string; onSelect?: never }
  | { /** Faz algo: vira botão. */ onSelect: () => void; to?: never }
);

type DockProps = Omit<React.ComponentProps<'nav'>, 'children'> & {
  /** Nome da barra, como "Atalhos". */
  label: string;
  items: DockItem[];
  /** Quanto o ícone sob o mouse cresce. 1 desliga. */
  magnification?: number;
};

const ALCANCE = 120; // px em volta do mouse em que os ícones crescem

export function Dock({ label, items, magnification = 1.4, className, ...props }: DockProps) {
  const listaRef = useRef<HTMLUListElement>(null);
  const centros = useRef<number[]>([]);
  const ampliar = useMediaQuery(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
  );

  const botoes = () =>
    Array.from(listaRef.current?.querySelectorAll<HTMLElement>('[data-dock]') ?? []);

  // As posições são medidas antes de crescer: medir durante faria os ícones tremerem
  const medir = () => {
    centros.current = botoes().map((el) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    });
  };

  const crescer = (e: React.PointerEvent) => {
    if (!ampliar) return;
    if (!centros.current.length) medir();
    botoes().forEach((el, i) => {
      const perto = Math.max(0, 1 - Math.abs(e.clientX - centros.current[i]) / ALCANCE);
      el.style.setProperty('--escala', String(1 + (magnification - 1) * perto));
    });
  };

  const voltar = () => {
    centros.current = [];
    botoes().forEach((el) => el.style.removeProperty('--escala'));
  };

  const estilo = (ativo?: boolean) =>
    cn(
      'relative flex w-[calc(2.75rem*var(--escala,1))] cursor-pointer flex-col items-center justify-center gap-1 rounded-campo pointer-fine:h-[calc(2.75rem*var(--escala,1))]',
      'text-conteudo transition-[width,height,background-color] duration-100 ease-out hover:bg-marca-suave motion-reduce:transition-none',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
      'pointer-coarse:min-h-12 pointer-coarse:w-full pointer-coarse:py-2',
      ativo &&
        'text-link after:absolute after:bottom-0.5 after:h-1 after:w-4 after:rounded-full after:bg-link'
    );

  return (
    <nav
      aria-label={label}
      className={cn(
        'mx-auto w-fit max-w-full rounded-cartao border border-contorno bg-superficie p-2 shadow-media pointer-coarse:w-full pointer-coarse:max-w-md',
        className
      )}
      {...props}
    >
      {/* Altura fixa: os ícones crescem para cima, para fora da barra, sem empurrar a página */}
      <ul
        ref={listaRef}
        onPointerEnter={medir}
        onPointerMove={crescer}
        onPointerLeave={voltar}
        className="flex items-end gap-1 pointer-fine:h-11"
      >
        {items.map((item) => {
          const dentro = (
            <>
              <Icon icon={item.icon} />
              <span
                aria-hidden="true"
                className="hidden max-w-full truncate text-legenda pointer-coarse:block"
              >
                {item.label}
              </span>
            </>
          );
          return (
            <li
              key={item.label}
              className="pointer-coarse:min-w-0 pointer-coarse:flex-1 pointer-coarse:*:w-full"
            >
              <Tooltip content={item.label} describe={false}>
                {item.to !== undefined ? (
                  <Link
                    data-dock
                    to={item.to}
                    aria-label={item.label}
                    aria-current={item.active ? 'page' : undefined}
                    className={estilo(item.active)}
                  >
                    {dentro}
                  </Link>
                ) : (
                  <button
                    data-dock
                    type="button"
                    onClick={item.onSelect}
                    aria-label={item.label}
                    aria-current={item.active ? 'true' : undefined}
                    className={estilo(item.active)}
                  >
                    {dentro}
                  </button>
                )}
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
