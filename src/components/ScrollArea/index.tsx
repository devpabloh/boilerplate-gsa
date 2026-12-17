import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';

const direcoes = {
  vertical: 'overflow-y-auto overflow-x-hidden',
  horizontal: 'overflow-x-auto overflow-y-hidden',
  both: 'overflow-auto'
} as const;

type ScrollAreaProps = Omit<React.ComponentProps<'div'>, 'tabIndex'> & {
  /**
   * Nome da área para o leitor de tela, como "Histórico de alterações".
   * Obrigatório: a área recebe foco quando rola, e o foco precisa anunciar algo.
   */
  label: string;
  orientation?: keyof typeof direcoes;
};

/**
 * Área com rolagem própria. Defina o tamanho pelo className: `h-64`, `max-h-80`, `w-full`...
 * Sem altura ou largura limitada, o conteúdo nunca transborda e não há rolagem.
 */
export function ScrollArea({
  label,
  orientation = 'vertical',
  className,
  children,
  ...props
}: ScrollAreaProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const conteudoRef = useRef<HTMLDivElement>(null);
  const [rola, setRola] = useState(false);

  // Só entra na ordem do Tab quando há o que rolar. Verifica de novo sempre que a área
  // ou o conteúdo mudam de tamanho (janela redimensionada, itens adicionados...)
  useEffect(() => {
    const area = areaRef.current;
    const conteudo = conteudoRef.current;
    if (!area || !conteudo) return;

    const medir = () =>
      setRola(area.scrollHeight > area.clientHeight || area.scrollWidth > area.clientWidth);

    const observador = new ResizeObserver(medir);
    observador.observe(area);
    observador.observe(conteudo);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      ref={areaRef}
      role="region"
      aria-label={label}
      tabIndex={rola ? 0 : undefined}
      className={cn(
        'scroll-area',
        direcoes[orientation],
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        className
      )}
      {...props}
    >
      {/* Na horizontal, o conteúdo cresce para os lados em vez de quebrar linha */}
      <div ref={conteudoRef} className={cn(orientation !== 'vertical' && 'w-max min-w-full')}>
        {children}
      </div>
    </div>
  );
}
