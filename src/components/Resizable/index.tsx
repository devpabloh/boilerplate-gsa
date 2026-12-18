import { Group, Panel, Separator } from 'react-resizable-panels';
import { cn } from '@/utils/cn';

// Painéis com divisória arrastável. Tamanhos: número = pixels, string = porcentagem
// (defaultSize="30" é 30%). A divisória é um role="separator" focável: as setas
// redimensionam, Home/End vão aos limites e Enter recolhe o painel `collapsible`.

export function ResizablePanelGroup({ className, ...props }: React.ComponentProps<typeof Group>) {
  return (
    // A direção (flex-row ou flex-col) a biblioteca aplica sozinha, pelo `orientation`
    <Group className={cn('size-full', className)} {...props} />
  );
}

export const ResizablePanel = Panel;

type ResizableHandleProps = Omit<React.ComponentProps<typeof Separator>, 'aria-label'> & {
  /** O que a divisória separa, como "Redimensionar lista de arquivos". */
  'aria-label': string;
  /** Mostra uma alça no meio, que deixa claro que dá para arrastar. */
  withHandle?: boolean;
};

export function ResizableHandle({ withHandle = true, className, ...props }: ResizableHandleProps) {
  return (
    <Separator
      className={cn(
        // Linha de 1px, mas área de arraste de 12px (a ::after), boa para o dedo
        'group relative flex w-px shrink-0 items-center justify-center bg-contorno',
        'after:absolute after:inset-y-0 after:left-1/2 after:w-3 after:-translate-x-1/2',
        'aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full',
        'aria-[orientation=horizontal]:after:inset-x-0 aria-[orientation=horizontal]:after:inset-y-auto aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-3 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2',
        'hover:bg-link focus-visible:bg-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        className
      )}
      {...props}
    >
      {withHandle && (
        <span
          aria-hidden="true"
          className="z-10 h-8 w-1.5 shrink-0 rounded-full border border-borda-campo bg-superficie group-hover:border-link group-aria-[orientation=horizontal]:h-1.5 group-aria-[orientation=horizontal]:w-8"
        />
      )}
    </Separator>
  );
}
