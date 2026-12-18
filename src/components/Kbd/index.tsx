import { cn } from '@/utils/cn';

// Nomes falados das teclas: o leitor de tela lê "Control", não "Ctrl" (e não lê "⌘").
const nomes: Record<string, string> = {
  Ctrl: 'Control',
  '⌘': 'Command',
  '⌥': 'Option',
  '⇧': 'Shift',
  Esc: 'Escape',
  '↵': 'Enter',
  '↑': 'seta para cima',
  '↓': 'seta para baixo',
  '←': 'seta para a esquerda',
  '→': 'seta para a direita'
};

/** Uma tecla. Símbolos ganham um nome legível para o leitor de tela. */
export function Kbd({ className, children, ...props }: React.ComponentProps<'kbd'>) {
  const falado = typeof children === 'string' ? nomes[children] : undefined;
  return (
    <kbd
      className={cn(
        'inline-flex h-6 min-w-6 items-center justify-center rounded-[4px] border border-contorno border-b-2 bg-superficie-alt px-1.5 font-sans text-legenda font-medium text-conteudo',
        className
      )}
      {...props}
    >
      {falado ? (
        <>
          <span aria-hidden="true">{children}</span>
          <span className="sr-only">{falado}</span>
        </>
      ) : (
        children
      )}
    </kbd>
  );
}

/** Combinação de teclas: <KbdGroup keys={['Ctrl', 'K']} />. */
export function KbdGroup({ keys, className }: { keys: string[]; className?: string }) {
  return (
    <kbd className={cn('inline-flex items-center gap-1', className)}>
      {keys.map((k, i) => (
        <span key={k} className="inline-flex items-center gap-1">
          {/* O "+" fica para o leitor de tela: "Control mais K" */}
          {i > 0 && <span className="text-legenda text-conteudo-sec">+</span>}
          <Kbd>{k}</Kbd>
        </span>
      ))}
    </kbd>
  );
}
