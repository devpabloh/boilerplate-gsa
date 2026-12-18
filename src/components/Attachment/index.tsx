import { createContext, use } from 'react';
import type { LucideIcon } from 'lucide-react';
import { CircleAlert } from 'lucide-react';
import { ButtonIcon } from '@/components/ButtonIcon';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

// Arquivo anexado (num formulário, numa mensagem). Composição:
// <Attachment> <AttachmentMedia/> <AttachmentContent> título + descrição </AttachmentContent>
//   <AttachmentActions> <AttachmentAction/> </AttachmentActions> </Attachment>

type Estado = 'idle' | 'uploading' | 'error';
type Contexto = { orientation: 'horizontal' | 'vertical'; state: Estado; emGrupo: boolean };

const AttachmentContexto = createContext<Contexto>({
  orientation: 'horizontal',
  state: 'idle',
  emGrupo: false
});
const GrupoContexto = createContext(false);

export function AttachmentGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <GrupoContexto value={true}>
      <div role="list" className={cn('flex flex-wrap gap-3', className)} {...props} />
    </GrupoContexto>
  );
}

type AttachmentProps = React.ComponentProps<'div'> & {
  orientation?: Contexto['orientation'];
  /** `uploading` mostra o carregando; `error` pinta a borda e o texto de erro. */
  state?: Estado;
  /** 0 a 100, durante o envio. Sem ele, o carregando gira sem porcentagem. */
  progress?: number;
};

export function Attachment({
  orientation = 'horizontal',
  state = 'idle',
  progress,
  className,
  children,
  ...props
}: AttachmentProps) {
  const emGrupo = use(GrupoContexto);
  const vertical = orientation === 'vertical';

  return (
    <AttachmentContexto value={{ orientation, state, emGrupo }}>
      <div
        role={emGrupo ? 'listitem' : undefined}
        aria-busy={state === 'uploading' || undefined}
        data-state={state}
        className={cn(
          'relative flex overflow-hidden rounded-campo border border-contorno bg-superficie text-conteudo',
          vertical ? 'w-40 flex-col' : 'w-full max-w-sm items-center gap-3 p-2 pr-1',
          state === 'error' && 'border-erro',
          className
        )}
        {...props}
      >
        {children}
        {state === 'uploading' && progress !== undefined && (
          <div
            role="progressbar"
            aria-label="Envio do arquivo"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="absolute inset-x-0 bottom-0 h-1 bg-superficie-alt"
          >
            <div
              className="h-full bg-link transition-[width] motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </AttachmentContexto>
  );
}

type AttachmentMediaProps = React.ComponentProps<'div'> & {
  /** `icon`: quadrado com ícone do tipo de arquivo. `image`: miniatura (passe um <img alt="">). */
  variant?: 'icon' | 'image';
};

export function AttachmentMedia({
  variant = 'icon',
  className,
  children,
  ...props
}: AttachmentMediaProps) {
  const { orientation, state } = use(AttachmentContexto);
  const vertical = orientation === 'vertical';

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden',
        variant === 'icon' && 'bg-marca-suave text-link',
        variant === 'image' && 'bg-superficie-alt [&>img]:size-full [&>img]:object-cover',
        vertical ? 'aspect-[4/3] w-full' : 'size-10 rounded-[6px]',
        className
      )}
      {...props}
    >
      {children}
      {state === 'uploading' && (
        // Véu sobre a miniatura enquanto envia; o anúncio vem do aria-busy e do texto
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-superficie/70"
        >
          <span className="size-5 animate-spin rounded-full border-2 border-link border-t-transparent motion-reduce:animate-none motion-reduce:border-t-link" />
        </div>
      )}
    </div>
  );
}

/** Ícone do tipo de arquivo dentro do AttachmentMedia. */
export function AttachmentIcon({ icon }: { icon: LucideIcon }) {
  return <Icon icon={icon} />;
}

export function AttachmentContent({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = use(AttachmentContexto);
  return (
    <div
      className={cn(
        'flex min-w-0 flex-1 flex-col',
        orientation === 'vertical' && 'px-3 pt-2 pb-3',
        className
      )}
      {...props}
    />
  );
}

export function AttachmentTitle({ className, ...props }: React.ComponentProps<'p'>) {
  // truncate + title: nome longo de arquivo não quebra o layout, mas fica legível no hover
  return (
    <p
      title={typeof props.children === 'string' ? props.children : undefined}
      className={cn('truncate text-apoio font-medium', className)}
      {...props}
    />
  );
}

export function AttachmentDescription({
  className,
  children,
  ...props
}: React.ComponentProps<'p'>) {
  const { state } = use(AttachmentContexto);
  return (
    <p
      className={cn(
        'flex items-center gap-1 truncate text-legenda',
        state === 'error' ? 'text-erro' : 'text-conteudo-sec',
        className
      )}
      {...props}
    >
      {state === 'error' && <Icon icon={CircleAlert} size="sm" />}
      {children}
    </p>
  );
}

export function AttachmentActions({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = use(AttachmentContexto);
  return (
    <div
      className={cn(
        'flex shrink-0 items-center',
        // No vertical, as ações flutuam no canto da miniatura
        orientation === 'vertical' &&
          'absolute top-1 right-1 rounded-campo bg-superficie/90 shadow-baixa',
        className
      )}
      {...props}
    />
  );
}

/** Botão de ação. O aria-label precisa dizer o arquivo: "Remover relatorio.pdf". */
export function AttachmentAction(props: React.ComponentProps<typeof ButtonIcon>) {
  return <ButtonIcon size="sm" variant="ghost" {...props} />;
}
