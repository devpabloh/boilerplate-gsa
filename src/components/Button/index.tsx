import type { VariantProps } from 'class-variance-authority';
import { Spinner } from '@/components/Spinner';
import { cn } from '@/utils/cn';
import { buttonVariants } from './estilos';

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    /** Desabilita o botão e mostra o indicador, para evitar envio duplicado. */
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  type = 'button',
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
}
