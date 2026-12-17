import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

// Cada variante é uma função do texto, não um tamanho. Os tamanhos vêm de global.css.
const textVariants = cva('', {
  variants: {
    variant: {
      titulo: 'text-titulo font-bold text-conteudo',
      secao: 'text-secao font-bold text-conteudo',
      subtitulo: 'text-subtitulo font-bold text-conteudo',
      corpo: 'text-corpo text-conteudo',
      apoio: 'text-apoio text-conteudo-sec',
      legenda: 'text-legenda text-conteudo-sec'
    }
  },
  defaultVariants: {
    variant: 'corpo'
  }
});

type TextVariant = NonNullable<VariantProps<typeof textVariants>['variant']>;
type TextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'strong';

// Tag usada quando ninguém passa `as`. A variante define a aparência; a tag, a semântica.
const tagPadrao: Record<TextVariant, TextTag> = {
  titulo: 'h1',
  secao: 'h2',
  subtitulo: 'h3',
  corpo: 'p',
  apoio: 'p',
  legenda: 'span'
};

type TextProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof textVariants> & {
    /** Troca só a tag HTML, mantendo a aparência da variante. */
    as?: TextTag;
  };

export function Text({ as, variant, className, ...props }: TextProps) {
  const Tag = as ?? tagPadrao[variant ?? 'corpo'];

  return <Tag className={cn(textVariants({ variant }), className)} {...props} />;
}
