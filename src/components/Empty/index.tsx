import type { LucideIcon } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';

// Estado vazio de uma tela ou lista. Diferencie os casos, porque cada um pede uma ação:
// primeiro uso ("Cadastre o primeiro projeto"), busca sem resultado ("Limpar filtros")
// e tudo concluído ("Nenhuma pendência").

export function Empty({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-4 rounded-cartao border border-dashed border-contorno px-6 py-12 text-center',
        className
      )}
      {...props}
    />
  );
}

export function EmptyMedia({ icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <div
      className={cn(
        'flex size-12 items-center justify-center rounded-full bg-marca-suave text-link',
        className
      )}
    >
      <Icon icon={icon} size="lg" />
    </div>
  );
}

type EmptyTitleProps = React.HTMLAttributes<HTMLElement> & {
  /** Siga a hierarquia da tela: se o vazio está sob um h2, use h3. */
  as?: 'h2' | 'h3' | 'h4' | 'p';
};

export function EmptyTitle({ as = 'h2', className, ...props }: EmptyTitleProps) {
  return <Text as={as} variant="subtitulo" className={className} {...props} />;
}

export function EmptyDescription({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <Text variant="apoio" className={cn('max-w-md', className)} {...props} />;
}

export function EmptyContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('mt-2 flex flex-wrap justify-center gap-3', className)} {...props} />;
}
