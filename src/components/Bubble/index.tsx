import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

// Balão de conversa. O canto "colado" (sem arredondar) aponta para quem falou.

const bubbleVariants = cva(
  'w-fit max-w-[75ch] rounded-cartao px-4 py-2.5 text-corpo break-words whitespace-pre-line',
  {
    variants: {
      variant: {
        /** Mensagem de quem está usando o sistema, à direita */
        sent: 'rounded-br-sm bg-marca text-sobre-marca',
        /** Mensagem de outra pessoa ou do sistema, à esquerda */
        received: 'rounded-bl-sm bg-superficie-alt text-conteudo'
      }
    },
    defaultVariants: { variant: 'received' }
  }
);

export type BubbleProps = React.ComponentProps<'div'> & VariantProps<typeof bubbleVariants>;

export function Bubble({ variant, className, ...props }: BubbleProps) {
  return <div className={cn(bubbleVariants({ variant }), className)} {...props} />;
}
