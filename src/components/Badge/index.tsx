import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

// Equivale ao Tag da SETD: situação com texto, em pílula.
// A cor reforça o texto, nunca o substitui: "Aprovado", não um círculo verde.
const badgeVariants = cva(
  'inline-flex w-fit items-center gap-2 rounded-full px-4 font-medium whitespace-nowrap text-conteudo',
  {
    variants: {
      variant: {
        info: 'bg-info-fundo',
        success: 'bg-sucesso-fundo',
        warning: 'bg-alerta-fundo',
        danger: 'bg-erro-fundo',
        neutral: 'bg-superficie-alt'
      },
      size: {
        sm: 'py-1 text-legenda',
        lg: 'py-2 text-apoio'
      }
    },
    defaultVariants: {
      variant: 'info',
      size: 'sm'
    }
  }
);

type BadgeProps = React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
