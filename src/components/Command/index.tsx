import { useEffect, useRef } from 'react';
import { Command as Cmdk } from 'cmdk';
import { Dialog as DialogRadix } from 'radix-ui';
import { Search } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';
import { normalizar } from '@/utils/normalizar';
import { rolarSoNaLista } from './rolagem';

// Lista com busca e navegação por teclado: paleta de comandos (Ctrl+K), busca global.
// Setas movem, Enter escolhe, Esc fecha. A busca ignora acentos e maiúsculas
// ("relatorio" acha "Relatório") e também procura nas `keywords` de cada item.

const filtrar = (valor: string, busca: string, palavras?: string[]) =>
  normalizar([valor, ...(palavras ?? [])].join(' ')).includes(normalizar(busca.trim())) ? 1 : 0;

export function Command({ className, ...props }: React.ComponentProps<typeof Cmdk>) {
  return (
    <Cmdk
      filter={filtrar}
      loop
      className={cn('flex flex-col text-conteudo', className)}
      {...props}
    />
  );
}

export function CommandInput({ className, ...props }: React.ComponentProps<typeof Cmdk.Input>) {
  return (
    <div className="flex items-center gap-2 border-b border-contorno-suave px-4 dark:border-contorno">
      <Icon icon={Search} size="sm" className="shrink-0 text-conteudo-sec" />
      <Cmdk.Input
        className={cn(
          'h-12 w-full bg-transparent text-corpo outline-none placeholder:text-placeholder',
          className
        )}
        {...props}
      />
    </div>
  );
}

export function CommandList({ className, ...props }: React.ComponentProps<typeof Cmdk.List>) {
  return (
    <Cmdk.List className={cn('max-h-80 scroll-py-2 overflow-y-auto p-2', className)} {...props} />
  );
}

export function CommandEmpty({ className, ...props }: React.ComponentProps<typeof Cmdk.Empty>) {
  return (
    <Cmdk.Empty
      className={cn('px-3 py-8 text-center text-apoio text-conteudo-sec', className)}
      {...props}
    />
  );
}

export function CommandGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Cmdk.Group>, 'ref'>) {
  return (
    <Cmdk.Group
      ref={(el) => rolarSoNaLista(el?.querySelector<HTMLElement>('[cmdk-group-heading]') ?? null)}
      className={cn(
        '[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-legenda [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-conteudo-sec',
        className
      )}
      {...props}
    />
  );
}

export function CommandItem({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Cmdk.Item>, 'ref'>) {
  return (
    <Cmdk.Item
      ref={rolarSoNaLista}
      className={cn(
        // Destaque com o azul cheio, como nos menus: o suave quase não aparece
        'group flex min-h-10 cursor-pointer items-center gap-3 rounded-[6px] px-3 py-2 text-apoio select-none [&_svg]:size-4 [&_svg]:shrink-0',
        'data-[selected=true]:bg-marca data-[selected=true]:text-sobre-marca data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50',
        className
      )}
      {...props}
    />
  );
}

export function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Cmdk.Separator>) {
  return (
    <Cmdk.Separator className={cn('mx-1 my-1 h-px bg-contorno-suave', className)} {...props} />
  );
}

/** Atalho à direita do item. Só visual: o atalho de verdade é registrado em outro lugar. */
export function CommandShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'ml-auto text-legenda tracking-wide text-conteudo-sec group-data-[selected=true]:text-sobre-marca',
        className
      )}
      {...props}
    />
  );
}

type CommandDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Título lido pelo leitor de tela ao abrir (não aparece na tela). */
  title?: string;
  /** Liga o atalho Ctrl+K (⌘K no Mac) para abrir e fechar. */
  shortcut?: boolean;
  children: React.ReactNode;
};

/** Paleta de comandos em modal. Ponha <CommandInput> e <CommandList> dentro. */
export function CommandDialog({
  open,
  onOpenChange,
  title = 'Paleta de comandos',
  shortcut = true,
  children
}: CommandDialogProps) {
  const anteriorRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!shortcut) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [shortcut, open, onOpenChange]);

  return (
    <DialogRadix.Root open={open} onOpenChange={onOpenChange}>
      <DialogRadix.Portal>
        <DialogRadix.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-esmaecer motion-reduce:animate-none" />
        <DialogRadix.Content
          aria-describedby={undefined}
          // Sem um DialogTrigger, o Radix não sabe para onde devolver o foco ao fechar
          onOpenAutoFocus={() => {
            anteriorRef.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            anteriorRef.current?.focus();
          }}
          className="fixed top-[15dvh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-cartao bg-superficie shadow-alta data-[state=open]:animate-surgir motion-reduce:animate-none dark:border dark:border-contorno"
        >
          <DialogRadix.Title className="sr-only">{title}</DialogRadix.Title>
          <Command label={title}>{children}</Command>
        </DialogRadix.Content>
      </DialogRadix.Portal>
    </DialogRadix.Root>
  );
}
