import { Menubar as Menu } from 'radix-ui';
import { Check, ChevronRight, Circle } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { menuEstilos as m } from '@/components/Menu/estilos';
import { cn } from '@/utils/cn';

// Barra de menus estilo aplicativo (Arquivo, Editar, Exibir). Um Tab entra na barra,
// as setas ← → andam entre os menus e, com um aberto, passam direto para o vizinho.
// Serve para editores e ferramentas com muitos comandos; para navegar entre páginas,
// use o NavigationMenu.

export const MenubarMenu = Menu.Menu;
export const MenubarGroup = Menu.Group;
export const MenubarRadioGroup = Menu.RadioGroup;
export const MenubarSub = Menu.Sub;

export function Menubar({ className, ...props }: React.ComponentProps<typeof Menu.Root>) {
  return (
    <Menu.Root
      className={cn(
        'flex h-12 w-fit items-center gap-1 rounded-campo border border-contorno bg-superficie p-1',
        className
      )}
      {...props}
    />
  );
}

export function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof Menu.Trigger>) {
  return (
    <Menu.Trigger
      className={cn(
        'flex h-10 cursor-pointer items-center rounded-[6px] px-3 text-apoio font-medium text-conteudo outline-none select-none',
        'hover:bg-superficie-alt data-[state=open]:bg-marca data-[state=open]:text-sobre-marca',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        className
      )}
      {...props}
    />
  );
}

export function MenubarContent({
  className,
  sideOffset = 6,
  align = 'start',
  ...props
}: React.ComponentProps<typeof Menu.Content>) {
  return (
    <Menu.Portal>
      <Menu.Content
        sideOffset={sideOffset}
        align={align}
        className={cn(m.conteudo, className)}
        {...props}
      />
    </Menu.Portal>
  );
}

type ItemProps = React.ComponentProps<typeof Menu.Item> & { variant?: 'default' | 'danger' };

export function MenubarItem({ className, variant = 'default', ...props }: ItemProps) {
  return (
    <Menu.Item className={cn(m.item, variant === 'danger' && m.perigo, className)} {...props} />
  );
}

export function MenubarCheckboxItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Menu.CheckboxItem>) {
  return (
    <Menu.CheckboxItem className={cn(m.item, m.comIndicador, className)} {...props}>
      <span className={m.indicador}>
        <Menu.ItemIndicator>
          <Icon icon={Check} size="sm" />
        </Menu.ItemIndicator>
      </span>
      {children}
    </Menu.CheckboxItem>
  );
}

export function MenubarRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Menu.RadioItem>) {
  return (
    <Menu.RadioItem className={cn(m.item, m.comIndicador, className)} {...props}>
      <span className={m.indicador}>
        <Menu.ItemIndicator>
          <Circle aria-hidden="true" className="size-2 fill-current" />
        </Menu.ItemIndicator>
      </span>
      {children}
    </Menu.RadioItem>
  );
}

export function MenubarLabel({ className, ...props }: React.ComponentProps<typeof Menu.Label>) {
  return <Menu.Label className={cn(m.rotulo, className)} {...props} />;
}

export function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator className={cn(m.separador, className)} {...props} />;
}

export function MenubarShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span aria-hidden="true" className={cn(m.atalho, className)} {...props} />;
}

export function MenubarSubTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Menu.SubTrigger>) {
  return (
    <Menu.SubTrigger className={cn(m.item, m.subGatilho, className)} {...props}>
      {children}
      <Icon icon={ChevronRight} size="sm" className="ml-auto" />
    </Menu.SubTrigger>
  );
}

export function MenubarSubContent({
  className,
  ...props
}: React.ComponentProps<typeof Menu.SubContent>) {
  return (
    <Menu.Portal>
      <Menu.SubContent className={cn(m.conteudo, className)} {...props} />
    </Menu.Portal>
  );
}
