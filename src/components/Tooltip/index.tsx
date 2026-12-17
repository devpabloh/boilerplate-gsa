import { cloneElement, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';

type Lado = 'top' | 'bottom' | 'left' | 'right';

const oposto: Record<Lado, Lado> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
const DISTANCIA = 8; // entre o gatilho e o tooltip
const MARGEM = 8; // mínimo até a borda da tela

function calcular(lado: Lado, gatilho: DOMRect, tip: DOMRect) {
  switch (lado) {
    case 'top':
      return {
        top: gatilho.top - tip.height - DISTANCIA,
        left: gatilho.left + (gatilho.width - tip.width) / 2
      };
    case 'bottom':
      return {
        top: gatilho.bottom + DISTANCIA,
        left: gatilho.left + (gatilho.width - tip.width) / 2
      };
    case 'left':
      return {
        top: gatilho.top + (gatilho.height - tip.height) / 2,
        left: gatilho.left - tip.width - DISTANCIA
      };
    case 'right':
      return {
        top: gatilho.top + (gatilho.height - tip.height) / 2,
        left: gatilho.right + DISTANCIA
      };
  }
}

function cabe({ top, left }: { top: number; left: number }, tip: DOMRect) {
  return (
    top >= MARGEM &&
    left >= MARGEM &&
    top + tip.height <= window.innerHeight - MARGEM &&
    left + tip.width <= window.innerWidth - MARGEM
  );
}

function posicionar(gatilho: HTMLElement, tip: HTMLElement, lado: Lado) {
  const g = gatilho.getBoundingClientRect();
  const t = tip.getBoundingClientRect();

  // Tenta o lado pedido; se não couber, o oposto
  let pos = calcular(lado, g, t);
  if (!cabe(pos, t)) {
    const alternativa = calcular(oposto[lado], g, t);
    if (cabe(alternativa, t)) pos = alternativa;
  }

  // Nunca deixa sair da tela
  const top = Math.min(Math.max(pos.top, MARGEM), window.innerHeight - t.height - MARGEM);
  const left = Math.min(Math.max(pos.left, MARGEM), window.innerWidth - t.width - MARGEM);
  tip.style.top = `${top}px`;
  tip.style.left = `${left}px`;
}

type TooltipProps = {
  /** Texto curto. Nunca coloque aqui a única explicação de algo essencial: no celular não há hover. */
  content: string;
  /** Um único elemento que recebe foco, como um Button. */
  children: React.ReactElement<{ 'aria-describedby'?: string }>;
  side?: Lado;
  /**
   * Liga o tooltip ao gatilho com aria-describedby, para o leitor de tela ler o texto.
   * Use `false` quando o texto já é o nome do gatilho (ex.: aria-label), senão ele é lido duas vezes.
   */
  describe?: boolean;
  className?: string;
};

export function Tooltip({
  content,
  children,
  side = 'top',
  describe = true,
  className
}: TooltipProps) {
  const id = useId();
  const gatilhoRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);
  const [aberto, setAberto] = useState(false);

  function agendar(abrir: boolean, espera: number) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAberto(abrir), espera);
  }

  // A Popover API coloca o tooltip numa camada acima de tudo: ele não é cortado
  // por contêineres com overflow, como a rolagem da tabela
  useLayoutEffect(() => {
    const tip = tipRef.current;
    const gatilho = gatilhoRef.current;
    if (!tip || !gatilho) return;

    if (aberto) {
      tip.showPopover();
      posicionar(gatilho, tip, side);
    } else if (tip.matches(':popover-open')) {
      tip.hidePopover();
    }
  }, [aberto, side]);

  // Aberto: fecha com Esc (WCAG 1.4.13) e acompanha o gatilho quando a página rola.
  // Não feche ao rolar: ao focar com Tab um botão fora da tela, o navegador rola até ele,
  // e o tooltip fecharia na mesma hora.
  useEffect(() => {
    const tip = tipRef.current;
    const gatilho = gatilhoRef.current;
    if (!aberto || !tip || !gatilho) return;

    let quadro = 0;
    const fecharComEsc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    const acompanhar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        const g = gatilho.getBoundingClientRect();
        const foraDaTela = g.bottom < 0 || g.top > window.innerHeight;
        if (foraDaTela) setAberto(false);
        else posicionar(gatilho, tip, side);
      });
    };

    document.addEventListener('keydown', fecharComEsc);
    window.addEventListener('scroll', acompanhar, true);
    window.addEventListener('resize', acompanhar);

    return () => {
      cancelAnimationFrame(quadro);
      document.removeEventListener('keydown', fecharComEsc);
      window.removeEventListener('scroll', acompanhar, true);
      window.removeEventListener('resize', acompanhar);
    };
  }, [aberto, side]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const idsExistentes = children.props['aria-describedby'];
  const gatilho = describe
    ? cloneElement(children, {
        'aria-describedby': [idsExistentes, id].filter(Boolean).join(' ')
      })
    : children;

  return (
    <>
      <span
        ref={gatilhoRef}
        className="inline-flex"
        onPointerEnter={(e) => e.pointerType !== 'touch' && agendar(true, 300)}
        onPointerLeave={() => agendar(false, 100)}
        onFocus={() => agendar(true, 0)}
        onBlur={() => agendar(false, 0)}
      >
        {gatilho}
      </span>

      <div
        ref={tipRef}
        id={id}
        role="tooltip"
        popover="manual"
        // O ponteiro pode passar para cima do tooltip sem que ele feche (WCAG 1.4.13)
        onPointerEnter={() => window.clearTimeout(timer.current)}
        onPointerLeave={() => agendar(false, 100)}
        className={cn(
          // Anula o estilo padrão do popover (centralizado na tela, com borda e padding)
          'fixed inset-auto m-0 max-w-xs',
          'rounded-[6px] border border-transparent bg-tooltip px-2 py-2 text-legenda text-sobre-marca',
          // No escuro, o fundo do tooltip dá 1,2:1 com a página: a borda marca o limite
          'dark:border-contorno',
          className
        )}
      >
        {content}
      </div>
    </>
  );
}
