import { cn } from '@/utils/cn';

type AspectRatioProps = React.ComponentProps<'div'> & {
  /** Largura ÷ altura: 16 / 9, 4 / 3, 1 (quadrado). */
  ratio?: number;
};

/**
 * Reserva a altura certa antes de a imagem ou o vídeo carregar, para a página não "pular"
 * (o que a métrica CLS mede). O filho ocupa a caixa inteira.
 */
export function AspectRatio({ ratio = 16 / 9, className, style, ...props }: AspectRatioProps) {
  return (
    <div
      style={{ aspectRatio: ratio, ...style }}
      className={cn(
        'relative w-full overflow-hidden [&>*]:absolute [&>*]:inset-0 [&>*]:size-full',
        className
      )}
      {...props}
    />
  );
}
