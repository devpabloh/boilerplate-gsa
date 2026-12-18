import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

// Linha de lista: mídia (ícone ou avatar), título, descrição e ações à direita.
// Use dentro de <ItemGroup> (vira uma <ul>), e cada Item vira um <li>.

const itemVariants = cva(
  'flex flex-wrap items-center gap-x-4 gap-y-2 rounded-campo text-conteudo',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border border-contorno',
        muted: 'bg-superficie-alt'
      },
      size: {
        sm: 'px-3 py-2',
        md: 'p-4'
      }
    },
    defaultVariants: { variant: 'default', size: 'md' }
  }
);

export function ItemGroup({ className, ...props }: React.ComponentProps<'ul'>) {
  return <ul className={cn('flex min-w-0 flex-col gap-2', className)} {...props} />;
}

type ItemProps = React.ComponentProps<'li'> & VariantProps<typeof itemVariants>;

export function Item({ variant, size, className, ...props }: ItemProps) {
  return <li className={cn(itemVariants({ variant, size }), className)} {...props} />;
}

export function ItemMedia({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'flex size-10 shrink-0 items-center justify-center rounded-campo bg-marca-suave text-link',
        className
      )}
      {...props}
    />
  );
}

export function ItemContent({ className, ...props }: React.ComponentProps<'div'>) {
  // Abaixo de 8rem de texto, as ações descem para a linha de baixo em vez de cortar o título
  return (
    <div className={cn('flex min-w-0 flex-[1_1_8rem] flex-col gap-0.5', className)} {...props} />
  );
}

export function ItemTitle({ className, ...props }: React.ComponentProps<'p'>) {
  return <p className={cn('truncate font-semibold', className)} {...props} />;
}

export function ItemDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p className={cn('text-apoio text-conteudo-sec', className)} {...props} />;
}

export function ItemActions({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('flex shrink-0 items-center gap-2', className)} {...props} />;
}
