import { ToggleGroup as ToggleGroupRadix } from 'radix-ui';
import { cn } from '@/utils/cn';

type ToggleGroupProps = React.ComponentProps<typeof ToggleGroupRadix.Root> & {
  /** Nome do grupo para o leitor de tela, como "Período". */
  'aria-label': string;
};

/**
 * Botões que ficam pressionados. `type="single"`: no máximo um (como abas de filtro).
 * `type="multiple"`: vários (como negrito e itálico). As setas movem entre os itens.
 */
export function ToggleGroup({ className, ...props }: ToggleGroupProps) {
  return (
    <ToggleGroupRadix.Root
      className={cn('inline-flex rounded-campo border border-marca', className)}
      {...props}
    />
  );
}

type ToggleGroupItemProps = React.ComponentProps<typeof ToggleGroupRadix.Item>;

export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return (
    <ToggleGroupRadix.Item
      className={cn(
        'inline-flex h-10 min-w-10 cursor-pointer items-center justify-center gap-2 px-4 text-apoio font-medium text-link transition-colors',
        'not-first:border-l not-first:border-marca first:rounded-l-[7px] last:rounded-r-[7px]',
        'enabled:hover:bg-marca-suave',
        // Pressionado: fundo preenchido, como o botão primário
        'data-[state=on]:bg-marca data-[state=on]:text-sobre-marca data-[state=on]:hover:bg-marca-forte',
        'relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}
