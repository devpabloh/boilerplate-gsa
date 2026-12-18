import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';

// Linha entre dois elementos, com um feixe de luz que a percorre. Mostra que algo vai de um
// ponto a outro. É invisível para o leitor de tela: diga a ligação também em texto.
// O contêiner precisa de `relative isolate` e os elementos ligados, de fundo opaco (a linha vai
// de centro a centro, por trás deles).

type AnimatedBeamProps = Omit<React.ComponentProps<'svg'>, 'from' | 'to'> & {
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  /** Quanto a linha se curva, em px. Negativo curva para o outro lado. */
  curvature?: number;
  /** Segundos que o feixe leva para atravessar. */
  duration?: number;
  delay?: number;
  /** O feixe vai do destino para a origem. */
  reverse?: boolean;
  /** Ligue ao useMovimento e ao PauseButton. */
  paused?: boolean;
};

export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  duration = 3,
  delay = 0,
  reverse = false,
  paused = false,
  className,
  ...props
}: AnimatedBeamProps) {
  const [caminho, setCaminho] = useState('');

  // useEffect, não useLayoutEffect: a ref do contêiner, que é pai, só fica pronta depois deste
  useEffect(() => {
    const caixa = containerRef.current;
    const de = fromRef.current;
    const para = toRef.current;
    if (!caixa || !de || !para) return;

    // Roda ao montar e sempre que algo muda de tamanho (girar o celular, aumentar a fonte)
    const observador = new ResizeObserver(() => {
      const c = caixa.getBoundingClientRect();
      const centro = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height / 2 };
      };
      const a = centro(de);
      const b = centro(para);
      // A curva puxa para o lado, em ângulo reto com a linha: serve deitada ou em pé
      const distancia = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const cx = (a.x + b.x) / 2 + ((b.y - a.y) / distancia) * curvature;
      const cy = (a.y + b.y) / 2 - ((b.x - a.x) / distancia) * curvature;
      setCaminho(`M ${a.x},${a.y} Q ${cx},${cy} ${b.x},${b.y}`);
    });
    [caixa, de, para].forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [containerRef, fromRef, toRef, curvature]);

  return (
    <svg
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      className={cn('pointer-events-none absolute inset-0 -z-10 size-full', className)}
      {...props}
    >
      <path d={caminho} strokeWidth={2} className="stroke-borda-campo" />
      <path
        d={caminho}
        pathLength={100}
        strokeWidth={4}
        strokeDasharray="20 100"
        strokeDashoffset={20}
        className="animate-feixe stroke-link motion-reduce:hidden"
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
          animationDirection: reverse ? 'reverse' : undefined,
          animationPlayState: paused ? 'paused' : undefined
        }}
      />
    </svg>
  );
}
