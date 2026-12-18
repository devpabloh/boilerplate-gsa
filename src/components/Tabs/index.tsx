import { Tabs as TabsRadix } from 'radix-ui';
import { cn } from '@/utils/cn';

// Abas: alternam painéis da mesma página. Para levar a outra URL, use links (NavigationMenu).
// Teclado: Tab entra na aba ativa, setas trocam de aba, Tab de novo vai para o painel.

/** `min-w-0`: dentro de grid ou flex, encolhe e deixa a lista de abas rolar em vez de estourar a página. */
export function Tabs({ className, ...props }: React.ComponentProps<typeof TabsRadix.Root>) {
  return <TabsRadix.Root className={cn('min-w-0', className)} {...props} />;
}

type TabsListProps = React.ComponentProps<typeof TabsRadix.List> & {
  /** Nome do grupo de abas, como "Seções do processo". */
  'aria-label': string;
};

export function TabsList({ className, ...props }: TabsListProps) {
  return (
    <TabsRadix.List
      className={cn(
        // Rola na horizontal no celular em vez de quebrar a linha
        'flex overflow-x-auto border-b border-contorno [scrollbar-width:thin] data-[orientation=vertical]:flex-col data-[orientation=vertical]:border-r data-[orientation=vertical]:border-b-0',
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsRadix.Trigger>) {
  return (
    <TabsRadix.Trigger
      className={cn(
        'relative inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 px-4 text-apoio font-medium whitespace-nowrap text-conteudo-sec transition-colors [&_svg]:size-4',
        'hover:text-conteudo enabled:hover:bg-superficie-alt',
        // Ativa: cor, peso E sublinhado grosso. Nunca só a cor (WCAG 1.4.1)
        'data-[state=active]:font-semibold data-[state=active]:text-link',
        'after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-t-full after:bg-transparent data-[state=active]:after:bg-link',
        'data-[orientation=vertical]:justify-start data-[orientation=vertical]:after:inset-x-auto data-[orientation=vertical]:after:inset-y-0 data-[orientation=vertical]:after:-right-px data-[orientation=vertical]:after:h-auto data-[orientation=vertical]:after:w-[3px]',
        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foco',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsRadix.Content>) {
  return (
    <TabsRadix.Content
      className={cn(
        'py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco data-[orientation=vertical]:px-6 data-[orientation=vertical]:py-0',
        className
      )}
      {...props}
    />
  );
}
