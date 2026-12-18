import { ContextMenu as Menu } from 'radix-ui';
import { Check, ChevronRight, Circle } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { menuEstilos as m } from '@/components/Menu/estilos';
import { cn } from '@/utils/cn';

// Menu do botão direito (e toque longo no celular, e Shift+F10 / tecla Menu no teclado).
// Ninguém descobre um menu escondido: toda ação dele precisa existir também num lugar
// visível, como um DropdownMenu de "Mais ações". Use-o só como atalho.

export const ContextMenu = Menu.Root;
export const ContextMenuGroup = Menu.Group;
export const ContextMenuRadioGroup = Menu.RadioGroup;
export const ContextMenuSub = Menu.Sub;

export function ContextMenuTrigger({
  className,
  ...props
}: React.ComponentProps<typeof Menu.Trigger>) {
  return (
    <Menu.Trigger
      className={cn(
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        className
      )}
      {...props}
    />
  );
}

export function ContextMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof Menu.Content>) {
  return (
    <Menu.Portal>
      <Menu.Content className={cn(m.conteudo, className)} {...props} />
    </Menu.Portal>
  );
}

type ItemProps = React.ComponentProps<typeof Menu.Item> & { variant?: 'default' | 'danger' };

export function ContextMenuItem({ className, variant = 'default', ...props }: ItemProps) {
  return (
    <Menu.Item className={cn(m.item, variant === 'danger' && m.perigo, className)} {...props} />
  );
}

export function ContextMenuCheckboxItem({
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

export function ContextMenuRadioItem({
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

export function ContextMenuLabel({ className, ...props }: React.ComponentProps<typeof Menu.Label>) {
  return <Menu.Label className={cn(m.rotulo, className)} {...props} />;
}

export function ContextMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator className={cn(m.separador, className)} {...props} />;
}

export function ContextMenuShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span aria-hidden="true" className={cn(m.atalho, className)} {...props} />;
}

export function ContextMenuSubTrigger({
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

export function ContextMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof Menu.SubContent>) {
  return (
    <Menu.Portal>
      <Menu.SubContent className={cn(m.conteudo, className)} {...props} />
    </Menu.Portal>
  );
}
