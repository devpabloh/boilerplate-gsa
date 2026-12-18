import { useEffect, useRef } from 'react';
import { PauseButton } from '@/components/PauseButton';
import { useMovimento } from '@/hooks/useMovimento';
import { useTema } from '@/hooks/usePreferencias';
import { cn } from '@/utils/cn';

// Fundo com pontos que flutuam devagar, desenhado em canvas. Só gasta processamento quando
// está à vista, e com "reduzir movimento" os pontos ficam parados.

type Ponto = { x: number; y: number; vx: number; vy: number; raio: number };

/** x e y vão de 0 a 1, assim os pontos se espalham de novo quando o tamanho muda. */
const criarPonto = (): Ponto => {
  const angulo = Math.random() * Math.PI * 2;
  const velocidade = 6 + Math.random() * 10; // px por segundo
  return {
    x: Math.random(),
    y: Math.random(),
    vx: Math.cos(angulo) * velocidade,
    vy: Math.sin(angulo) * velocidade,
    raio: 1 + Math.random() * 2
  };
};

type ParticlesBackgroundProps = React.ComponentProps<'div'> & {
  /** Quantidade de pontos. Acima de 150 pesa em celular simples. */
  quantity?: number;
};

export function ParticlesBackground({
  quantity = 60,
  className,
  children,
  ...props
}: ParticlesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pontosRef = useRef<Ponto[]>([]);
  const { reduzir, pausado, parado, alternar } = useMovimento();
  const { escuro } = useTema();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Aproveita os pontos que já existem: ao pausar ou trocar o tema, eles não pulam de lugar
    const pontos = Array.from({ length: quantity }, (_, i) => pontosRef.current[i] ?? criarPonto());
    pontosRef.current = pontos;

    let largura = 0;
    let altura = 0;
    let quadro = 0;
    let anterior = 0;

    const desenhar = () => {
      ctx.clearRect(0, 0, largura, altura);
      ctx.fillStyle = getComputedStyle(canvas).color; // text-link, que muda com o tema
      ctx.globalAlpha = 0.45;
      for (const p of pontos) {
        ctx.beginPath();
        ctx.arc(p.x * largura, p.y * altura, p.raio, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animar = (agora: number) => {
      const segundos = Math.min((agora - (anterior || agora)) / 1000, 0.1);
      anterior = agora;
      for (const p of pontos) {
        // Sai de um lado e volta pelo outro
        p.x = (p.x + (p.vx * segundos) / (largura || 1) + 1) % 1;
        p.y = (p.y + (p.vy * segundos) / (altura || 1) + 1) % 1;
      }
      desenhar();
      quadro = requestAnimationFrame(animar);
    };

    const tamanho = new ResizeObserver(() => {
      const escala = Math.min(window.devicePixelRatio || 1, 2);
      largura = canvas.clientWidth;
      altura = canvas.clientHeight;
      canvas.width = largura * escala;
      canvas.height = altura * escala;
      ctx.setTransform(escala, 0, 0, escala, 0, 0);
      desenhar();
    });
    tamanho.observe(canvas);

    const visivel = new IntersectionObserver(([entrada]) => {
      cancelAnimationFrame(quadro);
      anterior = 0;
      if (entrada.isIntersecting && !parado) quadro = requestAnimationFrame(animar);
    });
    visivel.observe(canvas);

    return () => {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      visivel.disconnect();
    };
  }, [quantity, parado, escuro]);

  return (
    <div className={cn('relative isolate overflow-hidden', className)} {...props}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 size-full text-link"
      />
      {children}
      {!reduzir && (
        <div className="absolute right-3 bottom-3">
          <PauseButton paused={pausado} onToggle={alternar} subject="animação do fundo" />
        </div>
      )}
    </div>
  );
}
