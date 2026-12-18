import { Toggle as ToggleRadix } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const toggleVariants = cva(
  [
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-campo font-medium text-link transition-colors [&_svg]:size-4 [&_svg]:shrink-0',
    'enabled:hover:bg-marca-suave',
    // Ligado: fundo preenchido. A diferença não é só de cor: muda o preenchimento inteiro
    'data-[state=on]:bg-marca data-[state=on]:text-sobre-marca data-[state=on]:hover:bg-marca-forte',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
    'disabled:cursor-not-allowed disabled:opacity-50'
  ],
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border border-marca'
      },
      size: {
        sm: 'h-8 min-w-8 px-2 text-legenda',
        md: 'h-10 min-w-10 px-3 text-apoio',
        lg: 'h-12 min-w-12 px-4 text-corpo'
      }
    },
    defaultVariants: { variant: 'default', size: 'md' }
  }
);

type ToggleProps = React.ComponentProps<typeof ToggleRadix.Root> &
  VariantProps<typeof toggleVariants>;

/**
 * Botão que fica pressionado (aria-pressed), como "Negrito" ou "Favoritar".
 * O nome não muda com o estado: "Favoritar" ligado é lido "Favoritar, pressionado".
 * Trocar o nome junto ("Desfavoritar") faria o leitor anunciar o contrário do que acontece.
 * Para liga/desliga de configuração, use o Switch.
 */
export function Toggle({ variant, size, className, ...props }: ToggleProps) {
  return (
    <ToggleRadix.Root className={cn(toggleVariants({ variant, size }), className)} {...props} />
  );
}
