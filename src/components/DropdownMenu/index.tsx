import { DropdownMenu as Menu } from 'radix-ui';
import { Check, ChevronRight, Circle } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { menuEstilos as m } from '@/components/Menu/estilos';
import { cn } from '@/utils/cn';

// Menu que abre por um botão. O Radix cuida do teclado: setas, Home/End, busca pela
// primeira letra, Esc fecha e devolve o foco ao botão, e o botão anuncia aria-expanded.

export const DropdownMenu = Menu.Root;
export const DropdownMenuTrigger = Menu.Trigger;
export const DropdownMenuGroup = Menu.Group;
export const DropdownMenuRadioGroup = Menu.RadioGroup;
export const DropdownMenuSub = Menu.Sub;

export function DropdownMenuContent({
  className,
  sideOffset = 4,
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

export function DropdownMenuItem({ className, variant = 'default', ...props }: ItemProps) {
  return (
    <Menu.Item className={cn(m.item, variant === 'danger' && m.perigo, className)} {...props} />
  );
}

export function DropdownMenuCheckboxItem({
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

export function DropdownMenuRadioItem({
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

export function DropdownMenuLabel({
  className,
  ...props
}: React.ComponentProps<typeof Menu.Label>) {
  return <Menu.Label className={cn(m.rotulo, className)} {...props} />;
}

export function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator className={cn(m.separador, className)} {...props} />;
}

/** Atalho de teclado exibido à direita. Só informa: o atalho em si é seu código que registra. */
export function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span aria-hidden="true" className={cn(m.atalho, className)} {...props} />;
}

export function DropdownMenuSubTrigger({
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

export function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof Menu.SubContent>) {
  return (
    <Menu.Portal>
      <Menu.SubContent className={cn(m.conteudo, className)} {...props} />
    </Menu.Portal>
  );
}
