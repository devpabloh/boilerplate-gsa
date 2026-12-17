import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

// Margem lateral igual à do .page-content da SETD: 16px no celular e 32px a partir de 1024px.
const containerVariants = cva('mx-auto w-full px-4 lg:px-8', {
  variants: {
    size: {
      sm: 'max-w-3xl', // 768px: formulários e textos longos
      md: 'max-w-5xl', // 1024px: telas de detalhe
      lg: 'max-w-7xl', // 1280px: listas, tabelas e painéis
      full: 'max-w-none' // telas que precisam de toda a largura
    }
  },
  defaultVariants: {
    size: 'lg'
  }
});

type ContainerTag = 'div' | 'main' | 'section' | 'header' | 'footer';

type ContainerProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof containerVariants> & {
    /** Troca só a tag HTML. Use `main` uma única vez por tela. */
    as?: ContainerTag;
  };

export function Container({ as: Tag = 'div', size, className, ...props }: ContainerProps) {
  return <Tag className={cn(containerVariants({ size }), className)} {...props} />;
}
