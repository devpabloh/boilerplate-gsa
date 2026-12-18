import { Check, Circle, X } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

// Trilha de acompanhamento: as etapas de um pedido ou processo, em ordem.
// O estado vem por ícone e por texto ("concluída", "etapa atual"), nunca só pela cor.

export type TraceStatus = 'done' | 'current' | 'pending' | 'error';

const estados: Record<TraceStatus, { texto: string; marcador: string; icone?: typeof Check }> = {
  done: { texto: 'concluída', marcador: 'border-link bg-link text-superficie', icone: Check },
  current: { texto: 'etapa atual', marcador: 'border-link bg-superficie text-link', icone: Circle },
  pending: { texto: 'pendente', marcador: 'border-borda-campo bg-superficie' },
  error: { texto: 'com problema', marcador: 'border-erro bg-erro text-superficie', icone: X }
};

export function Trace({ className, ...props }: React.ComponentProps<'ol'>) {
  return <ol className={cn('flex flex-col', className)} {...props} />;
}

type TraceItemProps = Omit<React.ComponentProps<'li'>, 'title'> & {
  status: TraceStatus;
  title: React.ReactNode;
  /** Quando aconteceu. Vira <time> com a data completa no title. */
  time?: Date;
  children?: React.ReactNode;
};

const hora = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
const completa = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full', timeStyle: 'short' });

export function TraceItem({ status, title, time, children, className, ...props }: TraceItemProps) {
  const e = estados[status];

  return (
    <li
      aria-current={status === 'current' ? 'step' : undefined}
      className={cn('group relative flex gap-4 pb-6 last:pb-0', className)}
      {...props}
    >
      {/* Linha que liga ao próximo; some no último. Cheia até onde já foi feito */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-7 bottom-1 left-3 w-0.5 -translate-x-1/2 group-last:hidden',
          status === 'done' ? 'bg-link' : 'bg-contorno'
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border-2',
          e.marcador
        )}
      >
        {e.icone && (
          <Icon
            icon={e.icone}
            size="sm"
            className={cn('size-3.5', status === 'current' && 'size-2.5 fill-current')}
          />
        )}
      </span>

      <div className="flex min-w-0 flex-col gap-1 pt-0.5">
        <p
          className={cn(
            'text-corpo font-semibold',
            status === 'pending' ? 'text-conteudo-sec' : 'text-conteudo',
            status === 'error' && 'text-erro'
          )}
        >
          {title}
          <span className="sr-only">, {e.texto}</span>
        </p>
        {time && (
          <time
            dateTime={time.toISOString()}
            title={completa.format(time)}
            className="text-legenda text-conteudo-sec"
          >
            {hora.format(time)}
          </time>
        )}
        {children && <div className="text-apoio text-conteudo-sec">{children}</div>}
      </div>
    </li>
  );
}
