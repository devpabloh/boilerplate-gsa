import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const spinnerVariants = cva(
  // Com movimento reduzido, gira devagar em vez de parar: parado, parece travado
  'inline-block shrink-0 animate-spin rounded-full border-current border-t-transparent motion-reduce:[animation-duration:2.5s]',
  {
    variants: {
      size: {
        sm: 'size-4 border-2',
        md: 'size-5 border-2',
        lg: 'size-8 border-3'
      }
    },
    defaultVariants: { size: 'md' }
  }
);

type SpinnerProps = Omit<React.ComponentProps<'span'>, 'children'> &
  VariantProps<typeof spinnerVariants>;

/**
 * Só o desenho que gira, na cor do texto em volta (`text-link` para azul).
 * É decorativo: quem usa anuncia o estado (role="status", aria-busy ou texto).
 * Para o pacote completo com anúncio, use o <Loading>.
 */
export function Spinner({ size, className, ...props }: SpinnerProps) {
  return (
    <span aria-hidden="true" className={cn(spinnerVariants({ size }), className)} {...props} />
  );
}
