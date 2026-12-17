import { CircleAlert } from 'lucide-react';
import { Avatar } from '@/components/Avatar';
import { Bubble } from '@/components/Bubble';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

const hora = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' });
const dataHora = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeStyle: 'short' });

type MessageProps = {
  /** Quem escreveu. Nas mensagens próprias aparece só para o leitor de tela ("Você"). */
  author: string;
  avatarSrc?: string;
  /** `me`: à direita, balão azul. `them`: à esquerda, com avatar e nome. */
  from: 'me' | 'them';
  time: Date;
  status?: 'sent' | 'sending' | 'error';
  /** Mostra "Tentar de novo" quando `status="error"`. */
  onRetry?: () => void;
  /** Esconde avatar e nome quando a mensagem anterior é da mesma pessoa. */
  continued?: boolean;
  children: React.ReactNode;
  className?: string;
};

export function Message({
  author,
  avatarSrc,
  from,
  time,
  status = 'sent',
  onRetry,
  continued = false,
  children,
  className
}: MessageProps) {
  const minha = from === 'me';

  return (
    <div
      className={cn(
        'flex items-end gap-2',
        minha && 'flex-row-reverse',
        continued ? 'mt-1' : 'mt-4',
        className
      )}
    >
      {!minha && (
        // Espaço do avatar mantido nas mensagens seguidas, para os balões ficarem alinhados
        // mb: altura da linha da hora (18px) + gap (4px), para o avatar encostar no balão
        <div className="mb-[1.375rem] w-8 shrink-0">
          {!continued && <Avatar name={author} src={avatarSrc} size="sm" />}
        </div>
      )}

      <div className={cn('flex min-w-0 flex-col gap-1', minha ? 'items-end' : 'items-start')}>
        {minha ? (
          <span className="sr-only">Você:</span>
        ) : (
          <span
            className={cn('text-legenda font-semibold text-conteudo-sec', continued && 'sr-only')}
          >
            {author}:
          </span>
        )}

        <Bubble
          variant={minha ? 'sent' : 'received'}
          className={cn(status === 'sending' && 'opacity-70')}
        >
          {children}
        </Bubble>

        <div className="flex items-center gap-2 text-legenda text-conteudo-sec">
          <time dateTime={time.toISOString()} title={dataHora.format(time)}>
            {hora.format(time)}
          </time>
          {status === 'sending' && <span>· Enviando…</span>}
          {status === 'error' && (
            <span className="inline-flex items-center gap-1 text-erro">
              <Icon icon={CircleAlert} size="sm" />
              Não enviada.
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="cursor-pointer font-semibold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                >
                  Tentar de novo
                </button>
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
