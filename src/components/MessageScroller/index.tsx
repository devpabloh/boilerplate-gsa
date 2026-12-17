import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/Button';
import { cn } from '@/utils/cn';

/** Distância do fim (px) que ainda conta como "está lendo as últimas". */
const FOLGA = 48;

type MessageScrollerProps = {
  /** Nome da conversa para o leitor de tela, como "Conversa com o suporte". */
  label: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * Lista de mensagens que acompanha as novas sem roubar a leitura: se a pessoa está no
 * fim, rola junto; se subiu para reler, fica parada e mostra "Novas mensagens".
 * `role="log"` faz o leitor de tela anunciar o que chegar.
 */
export function MessageScroller({ label, children, className }: MessageScrollerProps) {
  const area = useRef<HTMLDivElement>(null);
  const conteudo = useRef<HTMLDivElement>(null);
  const noFim = useRef(true);
  const [novas, setNovas] = useState(false);

  useEffect(() => {
    const el = area.current;
    const inner = conteudo.current;
    if (!el || !inner) return;

    // Cresceu (mensagem nova, imagem que carregou): segue o fim só se a pessoa estava lá
    const observer = new ResizeObserver(() => {
      if (noFim.current) el.scrollTop = el.scrollHeight;
      else setNovas(true);
    });
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  function aoRolar() {
    const el = area.current;
    if (!el) return;
    noFim.current = el.scrollHeight - el.scrollTop - el.clientHeight < FOLGA;
    if (noFim.current) setNovas(false);
  }

  function irParaNovas() {
    const el = area.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    // O botão some: o foco vai para a conversa, e não para o topo da página
    el.focus();
  }

  return (
    <div className={cn('relative flex min-h-0 flex-col', className)}>
      <div
        ref={area}
        role="log"
        aria-label={label}
        tabIndex={0}
        onScroll={aoRolar}
        className="scroll-area min-h-0 flex-1 overflow-y-auto rounded-campo px-4 pb-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
      >
        <div ref={conteudo}>{children}</div>
      </div>

      {novas && (
        <Button
          size="sm"
          onClick={irParaNovas}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full shadow-media"
        >
          <ArrowDown aria-hidden="true" className="size-4" />
          Novas mensagens
        </Button>
      )}
    </div>
  );
}
