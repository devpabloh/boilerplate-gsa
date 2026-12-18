import { useId } from 'react';
import { Popover as PopoverRadix } from 'radix-ui';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { painelEstilo } from './estilos';

// Painel flutuante preso a um botão, para conteúdo interativo curto (filtros, um formulário
// rápido, opções). Não é modal: Tab sai dele, clicar fora ou Esc fecha e o foco volta ao botão.
// Só para ler, sem interagir, prefira o Tooltip ou o HoverCard.

export const Popover = PopoverRadix.Root;
export const PopoverTrigger = PopoverRadix.Trigger;
export const PopoverAnchor = PopoverRadix.Anchor;
export const PopoverClose = PopoverRadix.Close;

type PopoverContentProps = React.ComponentProps<typeof PopoverRadix.Content> & {
  /** Título do painel; também vira o nome acessível do diálogo. */
  title?: React.ReactNode;
  /** Botão X no canto. Útil no toque, onde Esc não existe. */
  showClose?: boolean;
};

export function PopoverContent({
  title,
  showClose = true,
  align = 'start',
  sideOffset = 4,
  className,
  children,
  ...props
}: PopoverContentProps) {
  const tituloId = useId();
  return (
    <PopoverRadix.Portal>
      <PopoverRadix.Content
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        aria-labelledby={title ? tituloId : undefined}
        className={cn(painelEstilo, 'w-80 max-w-[calc(100vw-16px)] p-4', className)}
        {...props}
      >
        {(title || showClose) && (
          <div className="mb-3 flex items-start justify-between gap-4">
            {title && <PopoverTitle id={tituloId}>{title}</PopoverTitle>}
            {showClose && (
              <PopoverRadix.Close
                aria-label="Fechar"
                className="-m-1 ml-auto inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-campo text-conteudo-sec hover:bg-superficie-alt hover:text-conteudo focus-visible:outline-2 focus-visible:outline-foco"
              >
                <X aria-hidden="true" className="size-4" />
              </PopoverRadix.Close>
            )}
          </div>
        )}
        {children}
      </PopoverRadix.Content>
    </PopoverRadix.Portal>
  );
}

function PopoverTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-corpo font-semibold text-conteudo">
      {children}
    </h2>
  );
}
