import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

// Fundo quadriculado ou pontilhado que some nas bordas. É parado: não precisa de pausa.

const malhaVariants = cva('pointer-events-none absolute inset-0 -z-10', {
  variants: {
    variant: {
      lines:
        'bg-[linear-gradient(to_right,var(--malha)_1px,transparent_1px),linear-gradient(to_bottom,var(--malha)_1px,transparent_1px)]',
      dots: 'bg-[radial-gradient(var(--malha)_1.5px,transparent_1.5px)]'
    },
    fade: {
      center: '[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]',
      bottom: '[mask-image:linear-gradient(to_bottom,black,transparent)]',
      none: ''
    }
  },
  defaultVariants: { variant: 'lines', fade: 'center' }
});

type GridBackgroundProps = React.ComponentProps<'div'> &
  VariantProps<typeof malhaVariants> & {
    /** Lado de cada quadrado, em px. */
    cellSize?: number;
  };

export function GridBackground({
  variant,
  fade,
  cellSize = variant === 'dots' ? 20 : 40,
  className,
  children,
  ...props
}: GridBackgroundProps) {
  return (
    <div className={cn('relative isolate overflow-hidden', className)} {...props}>
      <div
        aria-hidden="true"
        style={{ backgroundSize: `${cellSize}px ${cellSize}px` }}
        className={cn(
          '[--malha:color-mix(in_srgb,var(--borda-campo)_40%,transparent)]',
          malhaVariants({ variant, fade })
        )}
      />
      {children}
    </div>
  );
}
