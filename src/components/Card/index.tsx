import { cva, type VariantProps } from 'class-variance-authority';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';

// Medidas do .p-card da SETD: 32px de padding, raio de 16px e borda suave.
const cardVariants = cva(
  'flex flex-col gap-6 rounded-cartao border border-contorno-suave bg-superficie p-8 text-conteudo',
  {
    variants: {
      elevation: {
        none: '',
        low: 'shadow-baixa',
        medium: 'shadow-media',
        high: 'shadow-alta'
      }
    },
    defaultVariants: {
      elevation: 'none'
    }
  }
);

type CardProps = React.ComponentProps<'div'> & VariantProps<typeof cardVariants>;

export function Card({ className, elevation, ...props }: CardProps) {
  return <div className={cn(cardVariants({ elevation }), className)} {...props} />;
}

export function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-1', className)} {...props} />;
}

type CardTitleProps = React.HTMLAttributes<HTMLElement> & {
  /** Nível do título. Siga a hierarquia da tela: se o card está sob um h2, use h3. */
  as?: 'h2' | 'h3' | 'h4';
};

export function CardTitle({ as = 'h2', className, ...props }: CardTitleProps) {
  return <Text as={as} className={cn('font-bold', className)} {...props} />;
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <Text variant="apoio" className={className} {...props} />;
}

export function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('flex-1', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('flex flex-wrap items-center gap-4', className)} {...props} />;
}
