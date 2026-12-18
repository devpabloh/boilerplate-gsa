import { Separator as SeparatorRadix } from 'radix-ui';
import { cn } from '@/utils/cn';

type SeparatorProps = React.ComponentProps<typeof SeparatorRadix.Root> & {
  /** Texto no meio da linha, como "ou". */
  label?: React.ReactNode;
};

/**
 * Linha divisória. `decorative` (padrão) some do leitor de tela; passe `decorative={false}`
 * quando a divisão separar conteúdos de fato (vira role="separator").
 * Antes de usar, veja se espaço em branco já não separa os grupos (Gestalt: proximidade).
 */
export function Separator({
  orientation = 'horizontal',
  decorative = true,
  label,
  className,
  ...props
}: SeparatorProps) {
  const linha = cn(
    'shrink-0 bg-contorno',
    orientation === 'horizontal' ? 'h-px w-full' : 'h-full min-h-4 w-px self-stretch',
    className
  );

  if (label) {
    return (
      <div className="flex items-center gap-3">
        <SeparatorRadix.Root decorative className={cn(linha, 'flex-1')} />
        <span className="text-apoio text-conteudo-sec">{label}</span>
        <SeparatorRadix.Root decorative className={cn(linha, 'flex-1')} />
      </div>
    );
  }

  return (
    <SeparatorRadix.Root
      orientation={orientation}
      decorative={decorative}
      className={linha}
      {...props}
    />
  );
}
