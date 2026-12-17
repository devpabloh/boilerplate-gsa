import { Collapsible as CollapsibleRadix } from 'radix-ui';
import { ChevronDown } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

// Mostra e esconde um trecho. O Radix liga o botão ao conteúdo (aria-controls) e
// anuncia aria-expanded. Para vários trechos em que só um abre por vez, prefira um Accordion.

export const Collapsible = CollapsibleRadix.Root;

type CollapsibleTriggerProps = React.ComponentProps<typeof CollapsibleRadix.Trigger>;

export function CollapsibleTrigger({ className, children, ...props }: CollapsibleTriggerProps) {
  return (
    <CollapsibleRadix.Trigger
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-4 rounded-campo px-4 py-3 text-left font-semibold text-conteudo',
        'hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        className
      )}
      {...props}
    >
      {children}
      <Icon
        icon={ChevronDown}
        className="text-conteudo-sec transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
      />
    </CollapsibleRadix.Trigger>
  );
}

type CollapsibleContentProps = React.ComponentProps<typeof CollapsibleRadix.Content>;

export function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  return (
    <CollapsibleRadix.Content className={cn('px-4 pb-4 text-conteudo', className)} {...props} />
  );
}
