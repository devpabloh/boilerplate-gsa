import { createContext, use } from 'react';
import { Accordion as AccordionRadix } from 'radix-ui';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

type Nivel = 2 | 3 | 4 | 5 | 6;
const NivelContexto = createContext<Nivel>(3);

type AccordionProps = React.ComponentProps<typeof AccordionRadix.Root> & {
  /**
   * Nível do heading de cada título (h3 por padrão). Acerte com a página: se o accordion
   * fica sob um h2, use 3. Quem navega por títulos no leitor de tela depende disso.
   */
  headingLevel?: Nivel;
};

/**
 * Seções que abrem e fecham, para conteúdo longo que a pessoa consulta por partes (FAQ, regras).
 * Não esconda o que quase todos precisam ler. `type="multiple"` deixa abrir várias ao mesmo tempo.
 */
export function Accordion({ headingLevel = 3, className, ...props }: AccordionProps) {
  return (
    <NivelContexto value={headingLevel}>
      <AccordionRadix.Root className={cn('border-y border-contorno', className)} {...props} />
    </NivelContexto>
  );
}

export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionRadix.Item>) {
  return (
    <AccordionRadix.Item
      className={cn('border-b border-contorno last:border-b-0', className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionRadix.Trigger>) {
  const Titulo = `h${use(NivelContexto)}` as const;
  return (
    // O botão fica dentro de um heading: aparece na lista de títulos do leitor de tela
    <AccordionRadix.Header asChild>
      <Titulo className="flex">
        <AccordionRadix.Trigger
          className={cn(
            'group flex min-h-12 flex-1 cursor-pointer items-center justify-between gap-4 py-3 text-left text-corpo font-semibold text-conteudo transition-colors',
            'hover:text-link hover:underline',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
          {...props}
        >
          {children}
          <ChevronDown
            aria-hidden="true"
            className="size-5 shrink-0 text-conteudo-sec transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
          />
        </AccordionRadix.Trigger>
      </Titulo>
    </AccordionRadix.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionRadix.Content>) {
  return (
    <AccordionRadix.Content
      className="overflow-hidden text-corpo text-conteudo data-[state=closed]:animate-recolher data-[state=open]:animate-expandir motion-reduce:animate-none"
      {...props}
    >
      <div className={cn('pb-4', className)}>{children}</div>
    </AccordionRadix.Content>
  );
}
