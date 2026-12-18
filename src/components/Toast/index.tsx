import { useSyncExternalStore } from 'react';
import { Toast as ToastRadix } from 'radix-ui';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';
import { filaDeAvisos, type Tom } from './fila';

const icones = { info: Info, success: CircleCheck, danger: CircleAlert };
const cores: Record<Tom, string> = {
  info: 'text-link',
  success: 'text-sucesso',
  danger: 'text-erro'
};

/**
 * Monte uma vez, perto da raiz do app. Mostra os avisos de toast() no canto inferior direito
 * (embaixo, no celular). O Radix pausa o tempo com o mouse em cima, com o foco dentro e com a
 * janela fora de foco; F8 leva o foco aos avisos; Esc e arrastar para o lado fecham.
 * Leitor de tela: anúncio educado (role=status); tom `danger` interrompe (assertivo).
 */
export function Toaster() {
  const avisos = useSyncExternalStore(filaDeAvisos.assinar, filaDeAvisos.ler, filaDeAvisos.ler);

  return (
    <ToastRadix.Provider swipeDirection="right" label="Avisos">
      {avisos.map(({ id, title, description, tone = 'info', action, duration }) => (
        <ToastRadix.Root
          key={id}
          type={tone === 'danger' ? 'foreground' : 'background'}
          duration={duration ?? (action ? 10000 : 6000)}
          onOpenChange={(aberto) => !aberto && filaDeAvisos.remover(id)}
          className={cn(
            'group relative flex items-start gap-3 rounded-campo border border-contorno-suave bg-superficie p-4 pr-12 text-conteudo shadow-alta dark:border-contorno',
            'data-[state=open]:animate-surgir motion-reduce:animate-none',
            'data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-transform data-[swipe=end]:hidden'
          )}
        >
          <Icon icon={icones[tone]} className={cn('mt-0.5 shrink-0', cores[tone])} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <ToastRadix.Title className="text-apoio font-semibold">{title}</ToastRadix.Title>
            {description && (
              <ToastRadix.Description className="text-apoio text-conteudo-sec">
                {description}
              </ToastRadix.Description>
            )}
            {action && (
              <ToastRadix.Action
                altText={action.altText}
                onClick={action.onClick}
                className="mt-1 self-start cursor-pointer rounded-campo text-apoio font-semibold text-link underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
              >
                {action.label}
              </ToastRadix.Action>
            )}
          </div>
          <ToastRadix.Close
            aria-label="Fechar aviso"
            className="absolute top-2 right-2 inline-flex size-8 cursor-pointer items-center justify-center rounded-campo text-conteudo-sec hover:bg-superficie-alt hover:text-conteudo focus-visible:outline-2 focus-visible:outline-foco"
          >
            <X aria-hidden="true" className="size-4" />
          </ToastRadix.Close>
        </ToastRadix.Root>
      ))}
      <ToastRadix.Viewport
        label="Avisos ({hotkey})"
        className="fixed right-0 bottom-0 z-[60] flex w-full max-w-sm flex-col gap-2 p-4 outline-none sm:right-4 sm:bottom-4 sm:p-0 pb-[max(1rem,env(safe-area-inset-bottom))]"
      />
    </ToastRadix.Provider>
  );
}
