import { cva, type VariantProps } from 'class-variance-authority';
import { Dialog as DialogRadix } from 'radix-ui';
import { X } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';

// Painel que entra pela borda da tela: detalhes de um item sem sair da lista, filtros,
// menu no celular. É um Dialog modal: foco preso, Esc e clique fora fecham, o foco volta
// a quem abriu e o resto da página fica inerte.

export const Sheet = DialogRadix.Root;
export const SheetTrigger = DialogRadix.Trigger;
export const SheetClose = DialogRadix.Close;

const sheetVariants = cva(
  'fixed z-50 flex flex-col gap-4 overflow-y-auto bg-superficie p-6 text-conteudo shadow-alta motion-reduce:animate-none dark:border-contorno',
  {
    variants: {
      side: {
        right:
          'inset-y-0 right-0 h-dvh w-[min(24rem,calc(100%-3rem))] data-[state=open]:animate-da-direita dark:border-l',
        left: 'inset-y-0 left-0 h-dvh w-[min(24rem,calc(100%-3rem))] data-[state=open]:animate-da-esquerda dark:border-r',
        top: 'inset-x-0 top-0 max-h-[85dvh] data-[state=open]:animate-do-topo dark:border-b',
        bottom:
          'inset-x-0 bottom-0 max-h-[85dvh] rounded-t-cartao pb-[max(1.5rem,env(safe-area-inset-bottom))] data-[state=open]:animate-subir dark:border-t'
      }
    },
    defaultVariants: { side: 'right' }
  }
);

type SheetContentProps = React.ComponentProps<typeof DialogRadix.Content> &
  VariantProps<typeof sheetVariants>;

export function SheetContent({ side, className, children, ...props }: SheetContentProps) {
  return (
    <DialogRadix.Portal>
      <DialogRadix.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-esmaecer motion-reduce:animate-none" />
      <DialogRadix.Content className={cn(sheetVariants({ side }), className)} {...props}>
        {children}
        <DialogRadix.Close
          aria-label="Fechar"
          className="absolute top-4 right-4 inline-flex size-10 cursor-pointer items-center justify-center rounded-campo text-conteudo-sec hover:bg-superficie-alt hover:text-conteudo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          <Icon icon={X} />
        </DialogRadix.Close>
      </DialogRadix.Content>
    </DialogRadix.Portal>
  );
}

export function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-2 pr-10', className)} {...props} />;
}

export function SheetTitle({ children, ...props }: React.ComponentProps<typeof DialogRadix.Title>) {
  return (
    <DialogRadix.Title asChild {...props}>
      <Text as="h2" variant="subtitulo">
        {children}
      </Text>
    </DialogRadix.Title>
  );
}

export function SheetDescription({
  children,
  ...props
}: React.ComponentProps<typeof DialogRadix.Description>) {
  return (
    <DialogRadix.Description asChild {...props}>
      <Text variant="apoio">{children}</Text>
    </DialogRadix.Description>
  );
}

/** Rodapé preso embaixo do painel (mt-auto), com as ações. */
export function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'mt-auto flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:justify-end',
        className
      )}
      {...props}
    />
  );
}
