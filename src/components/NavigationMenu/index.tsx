import { NavigationMenu as Nav } from 'radix-ui';
import { Link, useLocation } from 'react-router';
import { ChevronDown } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

// Navegação principal do site: links diretos e itens que abrem um painel de links.
// É um <nav> com lista de links (não um "menu" ARIA): Tab percorre os links, Enter/Espaço
// abre o painel, Esc fecha. No celular, ponha os mesmos links num BottomSheet.

const itemBase =
  'inline-flex h-10 cursor-pointer items-center gap-1 rounded-campo px-4 text-apoio font-medium text-conteudo transition-colors hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco';

/** Página atual: sublinhado azul grosso, para não depender só da cor. */
const ativo =
  'aria-[current=page]:text-link aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8';

export function NavigationMenu({ className, ...props }: React.ComponentProps<typeof Nav.Root>) {
  return <Nav.Root className={cn('relative z-40', className)} {...props} />;
}

export function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof Nav.List>) {
  return <Nav.List className={cn('flex flex-wrap items-center gap-1', className)} {...props} />;
}

export function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof Nav.Item>) {
  return <Nav.Item className={cn('relative', className)} {...props} />;
}

export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Nav.Trigger>) {
  return (
    <Nav.Trigger
      className={cn(itemBase, 'group data-[state=open]:bg-superficie-alt', className)}
      {...props}
    >
      {children}
      <Icon
        icon={ChevronDown}
        size="sm"
        className="transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
      />
    </Nav.Trigger>
  );
}

export function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof Nav.Content>) {
  return (
    <Nav.Content
      className={cn(
        'absolute top-full left-0 mt-2 w-max max-w-[min(36rem,calc(100vw-2rem))] rounded-cartao border border-contorno-suave bg-superficie p-3 shadow-media dark:border-contorno',
        'data-[state=open]:animate-surgir motion-reduce:animate-none',
        className
      )}
      {...props}
    />
  );
}

type NavigationMenuLinkProps = Omit<React.ComponentProps<typeof Nav.Link>, 'href' | 'asChild'> & {
  to: string;
  /** Dentro de um painel: bloco com título e descrição. */
  description?: string;
};

export function NavigationMenuLink({
  to,
  description,
  className,
  children,
  ...props
}: NavigationMenuLinkProps) {
  const { pathname } = useLocation();
  // Ativo na própria rota e nas de dentro (/projetos ativa em /projetos/123), menos a raiz
  const atual = pathname === to || (to !== '/' && pathname.startsWith(`${to}/`));

  return (
    <Nav.Link asChild active={atual} {...props}>
      <Link
        to={to}
        className={cn(
          description
            ? 'flex flex-col gap-1 rounded-campo p-3 hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco'
            : itemBase,
          ativo,
          className
        )}
      >
        {description ? (
          <>
            <span className="text-apoio font-semibold text-conteudo">{children}</span>
            <span className="text-legenda text-conteudo-sec">{description}</span>
          </>
        ) : (
          children
        )}
      </Link>
    </Nav.Link>
  );
}
