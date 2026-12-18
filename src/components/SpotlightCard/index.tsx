import { Card } from '@/components/Card';
import { cn } from '@/utils/cn';
import { seguirPonteiro } from '@/utils/ponteiro';

// Card com um foco de luz que segue o mouse, no fundo e na borda. A luz também acende quando
// o teclado entra no card. No toque ela não aparece: nada pode depender dela.

const luz =
  'pointer-events-none absolute rounded-[inherit] opacity-0 transition-opacity duration-200 motion-reduce:transition-none ' +
  'pointer-fine:group-hover/luz:opacity-100 group-has-focus-visible/luz:opacity-100';

const bordaAcesa = {
  background:
    'radial-gradient(14rem circle at var(--x, 50%) var(--y, 0%), var(--color-text-link), transparent) border-box',
  mask: 'linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0)'
};

export function SpotlightCard({
  className,
  children,
  onPointerMove,
  ...props
}: React.ComponentProps<typeof Card>) {
  return (
    <Card
      onPointerMove={(e) => {
        seguirPonteiro(e.currentTarget, e);
        onPointerMove?.(e);
      }}
      className={cn('group/luz relative isolate', className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          luz,
          'inset-0 -z-10 bg-[radial-gradient(18rem_circle_at_var(--x,50%)_var(--y,0%),color-mix(in_srgb,var(--color-text-link)_16%,transparent),transparent)]'
        )}
      />
      {/* Borda acesa: a máscara recorta o miolo e deixa só 2px em volta */}
      <span
        aria-hidden="true"
        className={cn(luz, '-inset-px border-2 border-transparent')}
        style={bordaAcesa}
      />
      {children}
    </Card>
  );
}
