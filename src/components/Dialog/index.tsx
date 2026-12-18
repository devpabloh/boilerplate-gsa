import { Dialog as DialogRadix } from 'radix-ui';
import { X } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';

// Modal. O Radix prende o foco dentro dele, fecha com Esc e com clique fora, devolve o
// foco a quem abriu e esconde o resto da página do leitor de tela (aria-modal).
// Todo Dialog precisa de um DialogTitle; a DialogDescription é lida ao abrir.

export const Dialog = DialogRadix.Root;
export const DialogTrigger = DialogRadix.Trigger;
export const DialogClose = DialogRadix.Close;

export function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogRadix.Overlay>) {
  return (
    <DialogRadix.Overlay
      className={cn(
        'fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-esmaecer motion-reduce:animate-none',
        className
      )}
      {...props}
    />
  );
}

type DialogContentProps = React.ComponentProps<typeof DialogRadix.Content> & {
  /** Esconde o X do canto (deixe um botão de fechar no rodapé). */
  hideClose?: boolean;
};

export function DialogContent({ className, children, hideClose, ...props }: DialogContentProps) {
  return (
    <DialogRadix.Portal>
      <DialogOverlay />
      <DialogRadix.Content
        className={cn(
          'fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-6 overflow-y-auto',
          'rounded-cartao bg-superficie p-6 text-conteudo shadow-alta dark:border dark:border-contorno',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
          'data-[state=open]:animate-surgir motion-reduce:animate-none',
          className
        )}
        {...props}
      >
        {children}
        {!hideClose && (
          <DialogRadix.Close
            aria-label="Fechar"
            className="absolute top-4 right-4 inline-flex size-10 cursor-pointer items-center justify-center rounded-campo text-conteudo-sec hover:bg-superficie-alt hover:text-conteudo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
          >
            <Icon icon={X} />
          </DialogRadix.Close>
        )}
      </DialogRadix.Content>
    </DialogRadix.Portal>
  );
}

export function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  // pr-10: o título não passa por baixo do X
  return <div className={cn('flex flex-col gap-2 pr-10', className)} {...props} />;
}

export function DialogTitle({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogRadix.Title>) {
  return (
    <DialogRadix.Title asChild {...props}>
      <Text as="h2" variant="subtitulo" className={className}>
        {children}
      </Text>
    </DialogRadix.Title>
  );
}

export function DialogDescription({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogRadix.Description>) {
  return (
    <DialogRadix.Description asChild {...props}>
      <Text variant="apoio" className={className}>
        {children}
      </Text>
    </DialogRadix.Description>
  );
}

export function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  // No celular os botões empilham, com a ação principal por cima
  return (
    <div
      className={cn('flex flex-col-reverse gap-3 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}
