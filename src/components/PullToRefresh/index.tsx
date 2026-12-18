import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

/** Quanto puxar (px, já com a resistência) para soltar e atualizar. */
const LIMITE = 64;
/** Até onde o indicador desce. */
const MAXIMO = 96;
/** Resistência: o conteúdo anda metade do que o dedo anda, como nos apps nativos. */
const RESISTENCIA = 0.5;

type PullToRefreshProps = {
  /** Busca os dados de novo. Enquanto a promessa não termina, o indicador fica girando. */
  onRefresh: () => Promise<unknown>;
  children: React.ReactNode;
  /** Nome da área rolável, para o leitor de tela. */
  label: string;
  className?: string;
};

type Fase = 'parado' | 'puxando' | 'pronto' | 'atualizando';

const textos: Record<Fase, string> = {
  parado: '',
  puxando: 'Puxe para atualizar',
  pronto: 'Solte para atualizar',
  atualizando: 'Atualizando…'
};

/**
 * "Puxar para atualizar" de celular, numa área com rolagem própria.
 * O gesto não existe para mouse e teclado (WCAG 2.5.1): ofereça também um botão "Atualizar"
 * na tela chamando a mesma função.
 */
export function PullToRefresh({ onRefresh, children, label, className }: PullToRefreshProps) {
  const area = useRef<HTMLDivElement>(null);
  const [puxado, setPuxado] = useState(0);
  const [fase, setFase] = useState<Fase>('parado');
  const [aviso, setAviso] = useState('');
  // Refs para os ouvintes nativos lerem o valor atual sem se registrarem de novo
  const inicio = useRef<number | null>(null);
  const atual = useRef({ puxado: 0, atualizando: false });
  const refresh = useRef(onRefresh);

  useEffect(() => {
    refresh.current = onRefresh;
  });

  useEffect(() => {
    const el = area.current;
    if (!el) return;

    function mover(valor: number) {
      atual.current.puxado = valor;
      setPuxado(valor);
      setFase(valor >= LIMITE ? 'pronto' : valor > 0 ? 'puxando' : 'parado');
    }

    function aoTocar(e: TouchEvent) {
      // Só começa se a lista já está no topo e nada está atualizando
      inicio.current =
        el!.scrollTop <= 0 && !atual.current.atualizando ? e.touches[0].clientY : null;
    }

    function aoArrastar(e: TouchEvent) {
      if (inicio.current === null) return;
      const dy = e.touches[0].clientY - inicio.current;
      if (dy <= 0) return mover(0);
      // Puxando para baixo no topo: o gesto é nosso, não da rolagem (precisa de passive: false)
      e.preventDefault();
      mover(Math.min(MAXIMO, dy * RESISTENCIA));
    }

    async function aoSoltar() {
      if (inicio.current === null) return;
      inicio.current = null;
      if (atual.current.puxado < LIMITE) return mover(0);

      atual.current.atualizando = true;
      setFase('atualizando');
      setPuxado(LIMITE);
      setAviso('Atualizando…');
      try {
        await refresh.current();
        setAviso('Lista atualizada.');
      } catch {
        setAviso('Não foi possível atualizar. Tente de novo.');
      } finally {
        atual.current.atualizando = false;
        mover(0);
      }
    }

    el.addEventListener('touchstart', aoTocar, { passive: true });
    el.addEventListener('touchmove', aoArrastar, { passive: false });
    el.addEventListener('touchend', aoSoltar);
    el.addEventListener('touchcancel', aoSoltar);
    return () => {
      el.removeEventListener('touchstart', aoTocar);
      el.removeEventListener('touchmove', aoArrastar);
      el.removeEventListener('touchend', aoSoltar);
      el.removeEventListener('touchcancel', aoSoltar);
    };
  }, []);

  const arrastando = fase === 'puxando' || fase === 'pronto';

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Indicador: decorativo; o anúncio vai pelo role="status" abaixo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center justify-end gap-1 pb-2 text-legenda text-conteudo-sec"
        style={{ height: puxado, opacity: Math.min(1, puxado / LIMITE) }}
      >
        {fase === 'atualizando' ? (
          <span className="size-5 animate-spin rounded-full border-2 border-link border-t-transparent motion-reduce:animate-none motion-reduce:border-t-link" />
        ) : (
          <Icon
            icon={ArrowDown}
            className={cn(
              'text-link transition-transform motion-reduce:transition-none',
              fase === 'pronto' && 'rotate-180'
            )}
          />
        )}
        <span>{textos[fase]}</span>
      </div>

      <div
        ref={area}
        role="region"
        aria-label={label}
        aria-busy={fase === 'atualizando' || undefined}
        tabIndex={0}
        style={{ transform: puxado ? `translateY(${puxado}px)` : undefined }}
        className={cn(
          // contain: o gesto não dispara o "recarregar página" do próprio navegador
          'scroll-area h-full overflow-y-auto overscroll-y-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foco',
          !arrastando && 'transition-transform duration-200 motion-reduce:transition-none'
        )}
      >
        {children}
      </div>

      <span role="status" className="sr-only">
        {aviso}
      </span>
    </div>
  );
}
