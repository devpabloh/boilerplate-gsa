import { Select as SelectRadix } from 'radix-ui';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useFieldControl } from '@/components/Field/contexto';
import { campoEstilo } from '@/components/Field/estilos';
import { Icon } from '@/components/Icons';
import { menuEstilos as m } from '@/components/Menu/estilos';
import { cn } from '@/utils/cn';

// Lista de escolha com visual próprio. Para listas simples, o NativeSelect é melhor
// no celular; para listas longas, o Combobox tem busca. Teclado: setas, Enter,
// digitar a primeira letra, Esc.

export const Select = SelectRadix.Root;
export const SelectGroup = SelectRadix.Group;
export const SelectValue = SelectRadix.Value;

export function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectRadix.Trigger>) {
  const ligado = useFieldControl(props);
  return (
    <SelectRadix.Trigger
      {...ligado}
      className={cn(
        campoEstilo,
        'flex h-10 cursor-pointer items-center justify-between gap-2 bg-superficie px-4 text-left data-placeholder:text-placeholder [&>span]:truncate',
        className
      )}
    >
      {children}
      <SelectRadix.Icon asChild>
        <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-conteudo-sec" />
      </SelectRadix.Icon>
    </SelectRadix.Trigger>
  );
}

export function SelectContent({
  className,
  children,
  position = 'popper',
  ...props
}: React.ComponentProps<typeof SelectRadix.Content>) {
  return (
    <SelectRadix.Portal>
      <SelectRadix.Content
        position={position}
        sideOffset={4}
        className={cn(
          m.conteudo,
          'max-h-(--radix-select-content-available-height) overflow-hidden p-0',
          position === 'popper' && 'w-(--radix-select-trigger-width)',
          className
        )}
        {...props}
      >
        <SelectRadix.ScrollUpButton className="flex h-6 cursor-default items-center justify-center text-conteudo-sec">
          <ChevronUp aria-hidden="true" className="size-4" />
        </SelectRadix.ScrollUpButton>
        <SelectRadix.Viewport className="p-1">{children}</SelectRadix.Viewport>
        <SelectRadix.ScrollDownButton className="flex h-6 cursor-default items-center justify-center text-conteudo-sec">
          <ChevronDown aria-hidden="true" className="size-4" />
        </SelectRadix.ScrollDownButton>
      </SelectRadix.Content>
    </SelectRadix.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectRadix.Item>) {
  return (
    <SelectRadix.Item className={cn(m.item, m.comIndicador, className)} {...props}>
      <span className={m.indicador}>
        <SelectRadix.ItemIndicator>
          <Icon icon={Check} size="sm" />
        </SelectRadix.ItemIndicator>
      </span>
      <SelectRadix.ItemText>{children}</SelectRadix.ItemText>
    </SelectRadix.Item>
  );
}

export function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectRadix.Label>) {
  return <SelectRadix.Label className={cn(m.rotulo, className)} {...props} />;
}

export function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectRadix.Separator>) {
  return <SelectRadix.Separator className={cn(m.separador, className)} {...props} />;
}
