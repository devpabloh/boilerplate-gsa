import { cva, type VariantProps } from 'class-variance-authority';
import { LoaderCircle } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-campo font-medium transition-colors ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco ' +
    'disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      // `enabled:hover:` para o botão desabilitado não reagir ao mouse
      variant: {
        primary: 'bg-marca text-sobre-marca enabled:hover:bg-marca-forte',
        outline:
          'border border-marca bg-transparent text-link enabled:hover:bg-marca-forte enabled:hover:text-sobre-marca',
        danger: 'bg-perigo text-sobre-marca enabled:hover:bg-perigo-forte',
        ghost: 'bg-transparent text-link enabled:hover:bg-marca-suave'
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-8 text-base'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md'
    }
  }
);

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
      {loading && (
        <Icon icon={LoaderCircle} size="sm" className="animate-spin motion-reduce:animate-none" />
      )}
      {children}
    </button>
  );
}
