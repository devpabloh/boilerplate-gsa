import { HoverCard as HoverCardRadix } from 'radix-ui';
import { painelEstilo } from '@/components/Popover/estilos';
import { cn } from '@/utils/cn';

// Prévia ao passar o mouse ou focar um link (perfil de uma pessoa, resumo de um processo).
// Só complementa: no toque não abre, e o leitor de tela não lê o cartão. Nada essencial
// pode ficar só aqui; o link precisa levar à mesma informação.

type HoverCardProps = React.ComponentProps<typeof HoverCardRadix.Root>;

/** Abre após 500ms (passar o mouse por cima sem querer não abre) e fecha 200ms após sair. */
export function HoverCard({ openDelay = 500, closeDelay = 200, ...props }: HoverCardProps) {
  return <HoverCardRadix.Root openDelay={openDelay} closeDelay={closeDelay} {...props} />;
}

export const HoverCardTrigger = HoverCardRadix.Trigger;

export function HoverCardContent({
  align = 'start',
  sideOffset = 6,
  className,
  ...props
}: React.ComponentProps<typeof HoverCardRadix.Content>) {
  return (
    <HoverCardRadix.Portal>
      <HoverCardRadix.Content
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        className={cn(
          painelEstilo,
          'max-h-(--radix-hover-card-content-available-height) w-72 max-w-[calc(100vw-16px)] p-4',
          className
        )}
        {...props}
      />
    </HoverCardRadix.Portal>
  );
}
