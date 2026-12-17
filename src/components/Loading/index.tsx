import { LoaderCircle } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

type LoadingProps = {
  /** Lido pelo leitor de tela e, com `showLabel`, mostrado na tela. Diga o que está carregando. */
  label?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

// Para ações pontuais. Para conteúdo com layout conhecido, prefira o Skeleton.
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
      <Icon
        icon={LoaderCircle}
        size={size}
        // Com movimento reduzido, gira devagar em vez de parar: parado, parece travado
        className="animate-spin text-link motion-reduce:[animation-duration:2s]"
      />
      <span className={cn(!showLabel && 'sr-only')}>{label}</span>
    </div>
  );
}
