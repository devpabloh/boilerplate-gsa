import { Spinner } from '@/components/Spinner';
import { cn } from '@/utils/cn';

type LoadingProps = {
  /** Lido pelo leitor de tela e, com `showLabel`, mostrado na tela. Diga o que está carregando. */
  label?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

// Spinner com anúncio. Para ações pontuais; para conteúdo com layout conhecido, prefira o Skeleton.
export function Loading({
  label = 'Carregando...',
  showLabel = false,
  size = 'md',
  className
}: LoadingProps) {
  return (
    <div
      role="status"
      className={cn('inline-flex items-center gap-2 text-apoio text-conteudo-sec', className)}
    >
      <Spinner size={size} className="text-link" />
      <span className={cn(!showLabel && 'sr-only')}>{label}</span>
    </div>
  );
}
