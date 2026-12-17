import { cn } from '@/utils/cn';

// Bloco que imita o formato do conteúdo enquanto ele carrega. Defina o tamanho pelo className:
// <Skeleton className="h-6 w-48" />
//
// É decorativo (aria-hidden). Quem avisa o carregamento é o contêiner, com aria-busy e um texto:
// <div aria-busy="true"><span className="sr-only">Carregando projetos...</span><Skeleton /></div>
export function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-campo bg-superficie-alt motion-reduce:animate-none',
        className
      )}
      {...props}
    />
  );
}
