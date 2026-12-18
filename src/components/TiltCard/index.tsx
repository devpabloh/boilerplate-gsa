import { useRef } from 'react';
import { Card } from '@/components/Card';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/utils/cn';
import { seguirPonteiro } from '@/utils/ponteiro';

// Card que inclina em 3D seguindo o mouse. É só enfeite: no toque e com "reduzir movimento"
// ele fica parado, então nenhuma informação pode depender do efeito.

type TiltCardProps = React.ComponentProps<typeof Card> & {
  /** Inclinação máxima, em graus. Acima de 12 o texto fica difícil de ler. */
  maxTilt?: number;
  /** Brilho que acompanha o mouse. */
  glare?: boolean;
  /** Classes do espaço em volta do card, como largura e posição no grid. */
  wrapperClassName?: string;
};

export function TiltCard({
  maxTilt = 8,
  glare = true,
  wrapperClassName,
  className,
  children,
  ...props
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const podeInclinar = useMediaQuery(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
  );

  const inclinar = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !podeInclinar) return;
    const { x, y } = seguirPonteiro(el, e);
    el.style.setProperty('--gira-x', `${(0.5 - y) * 2 * maxTilt}deg`);
    el.style.setProperty('--gira-y', `${(x - 0.5) * 2 * maxTilt}deg`);
  };

  const soltar = () => {
    ref.current?.style.removeProperty('--gira-x');
    ref.current?.style.removeProperty('--gira-y');
  };

  return (
    // O mouse é medido aqui, no espaço parado: no card inclinado, a borda fugiria e tremeria
    <div
      ref={ref}
      onPointerMove={inclinar}
      onPointerLeave={soltar}
      className={cn('group/tilt [perspective:1000px]', wrapperClassName)}
    >
      <Card
        className={cn(
          'relative h-full transition-[transform,box-shadow] duration-200 ease-out [transform-style:preserve-3d]',
          podeInclinar &&
            '[transform:rotateX(var(--gira-x,0deg))_rotateY(var(--gira-y,0deg))] group-hover/tilt:shadow-media',
          className
        )}
        {...props}
      >
        {glare && podeInclinar && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),color-mix(in_srgb,var(--color-text-link)_14%,transparent),transparent_60%)] opacity-0 transition-opacity duration-200 group-hover/tilt:opacity-100"
          />
        )}
        {children}
      </Card>
    </div>
  );
}

type TiltCardLayerProps = React.ComponentProps<'div'> & {
  /** Distância até o card, em px. Camadas mais altas parecem mais próximas. */
  depth?: number;
};

/** Parte do card que "flutua" acima dele. Deve ser filha direta do TiltCard. */
export function TiltCardLayer({ depth = 30, style, ...props }: TiltCardLayerProps) {
  const reduzir = useMediaQuery('(prefers-reduced-motion: reduce), (hover: none)');
  return (
    <div
      style={{ transform: reduzir ? undefined : `translateZ(${depth}px)`, ...style }}
      {...props}
    />
  );
}
