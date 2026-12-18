import { createContext, use, useState } from 'react';
import { NavLink } from 'react-router';
import type { LucideIcon } from 'lucide-react';
import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { ButtonIcon } from '@/components/ButtonIcon';
import { Sheet, SheetContent, SheetTitle } from '@/components/Sheet';
import { Tooltip } from '@/components/Tooltip';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/utils/cn';

// Navegação lateral do sistema. No computador fica fixa e pode ser recolhida só com ícones
// (a escolha fica salva); no celular some e abre como Sheet pelo <SidebarTrigger>.
// É um <nav> com nome; o item da página atual tem aria-current="page" (via NavLink).

type Contexto = {
  recolhido: boolean;
  alternar: () => void;
  celular: boolean;
  aberto: boolean;
  setAberto: (v: boolean) => void;
};

const SidebarContexto = createContext<Contexto | null>(null);

function useSidebar() {
  const c = use(SidebarContexto);
  if (!c) throw new Error('Use as partes do Sidebar dentro de <SidebarLayout>.');
  return c;
}

type SidebarLayoutProps = React.ComponentProps<'div'> & {
  /** Onde guardar no navegador se a barra está recolhida. Sem isso, não guarda. */
  storageKey?: string;
};

/** Envolve a barra e o conteúdo da página, lado a lado. */
export function SidebarLayout({ storageKey, className, ...props }: SidebarLayoutProps) {
  const celular = !useMediaQuery('(min-width: 768px)');
  const [aberto, setAberto] = useState(false);
  const [recolhido, setRecolhido] = useState(() =>
    storageKey ? localStorage.getItem(storageKey) === '1' : false
  );

  const alternar = () => {
    setRecolhido((r) => {
      if (storageKey) localStorage.setItem(storageKey, r ? '0' : '1');
      return !r;
    });
  };

  return (
    <SidebarContexto
      value={{ recolhido: recolhido && !celular, alternar, celular, aberto, setAberto }}
    >
      <div className={cn('flex min-h-0', className)} {...props} />
    </SidebarContexto>
  );
}

type SidebarProps = {
  /** Nome do <nav>, como "Menu principal". */
  label: string;
  children: React.ReactNode;
  className?: string;
};

export function Sidebar({ label, children, className }: SidebarProps) {
  const { recolhido, alternar, celular, aberto, setAberto } = useSidebar();

  if (celular) {
    return (
      <Sheet open={aberto} onOpenChange={setAberto}>
        <SheetContent side="left" aria-describedby={undefined} className="w-72 gap-0 p-0">
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <nav aria-label={label} className="flex min-h-0 flex-1 flex-col">
            {children}
          </nav>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <aside
      className={cn(
        'flex shrink-0 flex-col border-r border-contorno bg-superficie-alt transition-[width] duration-200 motion-reduce:transition-none',
        recolhido ? 'w-16' : 'w-64',
        className
      )}
    >
      <nav aria-label={label} className="flex min-h-0 flex-1 flex-col">
        {children}
      </nav>
      <div
        className={cn(
          'flex border-t border-contorno p-2',
          recolhido ? 'justify-center' : 'justify-end'
        )}
      >
        <ButtonIcon
          icon={recolhido ? PanelLeftOpen : PanelLeftClose}
          aria-label={recolhido ? 'Expandir menu' : 'Recolher menu'}
          aria-expanded={!recolhido}
          onClick={alternar}
        />
      </div>
    </aside>
  );
}

type SidebarHeaderProps = {
  /** Marca pequena, sempre visível (também com a barra recolhida). */
  logo: React.ReactNode;
  /** Nome do sistema; some quando a barra recolhe. */
  title: string;
  className?: string;
};

export function SidebarHeader({ logo, title, className }: SidebarHeaderProps) {
  const { recolhido } = useSidebar();
  return (
    <div
      className={cn(
        'flex h-16 shrink-0 items-center gap-3 px-4',
        recolhido && 'justify-center px-2',
        className
      )}
    >
      {logo}
      <span className={cn('truncate font-semibold text-conteudo', recolhido && 'sr-only')}>
        {title}
      </span>
    </div>
  );
}

export function SidebarContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2 py-2', className)}
      {...props}
    />
  );
}

/** Links fixos embaixo (Configurações, Ajuda). Recebe <SidebarItem>. */
export function SidebarFooter({
  className,
  children
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <ul className={cn('flex flex-col gap-1 border-t border-contorno p-2', className)}>
      {children}
    </ul>
  );
}

type SidebarGroupProps = React.ComponentProps<'div'> & { label?: string };

/** Grupo de links com título. Recolhido, o título vira uma linha e continua para o leitor de tela. */
export function SidebarGroup({ label, className, children, ...props }: SidebarGroupProps) {
  const { recolhido } = useSidebar();
  return (
    <div className={cn('flex flex-col gap-1', className)} {...props}>
      {label && (
        <h2
          className={cn(
            'px-3 pb-1 text-legenda font-semibold tracking-wide text-conteudo-sec uppercase',
            recolhido && 'sr-only'
          )}
        >
          {label}
        </h2>
      )}
      {label && recolhido && <span aria-hidden="true" className="mx-3 mb-1 h-px bg-contorno" />}
      <ul className="flex flex-col gap-1">{children}</ul>
    </div>
  );
}

type SidebarItemProps = {
  /** Rota do react-router. A página atual ganha aria-current="page" e destaque. */
  to: string;
  icon: LucideIcon;
  /** Texto do link. Recolhido, vira dica ao lado e continua sendo o nome do link. */
  children: string;
  /** Use em "/" para não ficar ativo em todas as páginas. */
  end?: boolean;
  /** Número ao lado, como pendências. */
  count?: number;
};

export function SidebarItem({ to, icon: Icone, children, end, count }: SidebarItemProps) {
  const { recolhido, celular, setAberto } = useSidebar();

  const link = (
    <NavLink
      to={to}
      end={end}
      onClick={() => celular && setAberto(false)}
      className={cn(
        'relative flex min-h-10 items-center gap-3 rounded-campo px-3 text-apoio font-medium text-conteudo transition-colors',
        'hover:bg-contorno-suave',
        // Atual: fundo azul cheio + barra lateral, não só a cor do texto
        'aria-[current=page]:bg-marca aria-[current=page]:text-sobre-marca aria-[current=page]:hover:bg-marca-forte',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        recolhido && 'size-10 justify-center px-0'
      )}
    >
      <Icone aria-hidden="true" className="size-5 shrink-0" />
      <span className={cn('flex-1 truncate', recolhido && 'sr-only')}>{children}</span>
      {count !== undefined && count > 0 && (
        <span
          className={cn(
            'rounded-full bg-erro px-1.5 text-legenda font-semibold text-sobre-marca tabular-nums',
            recolhido && 'absolute top-0.5 right-1 min-w-4 px-1 text-center text-[0.625rem]'
          )}
        >
          {count}
          <span className="sr-only"> pendentes</span>
        </span>
      )}
    </NavLink>
  );

  return (
    // Recolhido: o Tooltip envolve o link num <span>; o flex centraliza o ícone na barra
    <li className={cn(recolhido && 'flex justify-center')}>
      {recolhido ? (
        <Tooltip content={children} side="right" describe={false}>
          {link}
        </Tooltip>
      ) : (
        link
      )}
    </li>
  );
}

/** Botão de abrir o menu no celular. Ponha no cabeçalho da página; no computador some. */
export function SidebarTrigger({ label = 'Abrir menu' }: { label?: string }) {
  const { celular, setAberto } = useSidebar();
  if (!celular) return null;
  return <ButtonIcon icon={Menu} aria-label={label} onClick={() => setAberto(true)} />;
}
