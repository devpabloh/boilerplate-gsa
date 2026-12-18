import { PauseButton } from '@/components/PauseButton';
import { useMovimento } from '@/hooks/useMovimento';
import { cn } from '@/utils/cn';

// Fundo com manchas de cor que se movem devagar, para uma abertura de página. As cores são
// fracas de propósito: o texto por cima precisa manter o contraste em qualquer ponto.
// Use no máximo um por tela.

const mancha =
  'absolute aspect-square rounded-full blur-3xl will-change-transform motion-reduce:animate-none';

export function AuroraBackground({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { reduzir, pausado, alternar } = useMovimento();
  const style = { animationPlayState: pausado ? 'paused' : 'running' };

  return (
    <div className={cn('relative isolate overflow-hidden', className)} {...props}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          style={style}
          className={cn(mancha, '-top-1/2 -left-[10%] w-3/5 animate-aurora bg-link/15')}
        />
        <div
          style={{ ...style, animationDelay: '-8s', animationDirection: 'alternate-reverse' }}
          className={cn(mancha, '-right-[10%] -bottom-1/2 w-3/5 animate-aurora bg-sucesso/12')}
        />
        <div
          style={{ ...style, animationDelay: '-14s' }}
          className={cn(mancha, 'top-0 left-1/3 w-2/5 animate-aurora bg-marca/10')}
        />
      </div>
      {children}
      {!reduzir && (
        <div className="absolute right-3 bottom-3">
          <PauseButton paused={pausado} onToggle={alternar} subject="animação do fundo" />
        </div>
      )}
    </div>
  );
}
