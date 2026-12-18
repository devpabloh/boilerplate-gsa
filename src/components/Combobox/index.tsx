import { useId, useState } from 'react';
import { Command } from 'cmdk';
import { Popover } from 'radix-ui';
import { Check, ChevronsUpDown, CircleAlert, Search } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';
import { normalizar } from '@/utils/normalizar';

export type ComboboxOption = { value: string; label: string };

type ComboboxProps = {
  /** Sempre visível, como nos outros campos. */
  label: string;
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

/** Busca sem acento e sem caixa: "sao" acha "São Lourenço da Mata". */
const filtrar = (_valor: string, busca: string, palavras?: string[]) =>
  normalizar(palavras?.join(' ') ?? '').includes(normalizar(busca.trim())) ? 1 : 0;

/**
 * Escolha de um item numa lista longa, com busca (municípios, órgãos, servidores).
 * Para até ~7 opções, prefira rádios ou um select: tudo fica visível sem clicar.
 */
export function Combobox({
  label,
  options,
  value,
  onValueChange,
  placeholder = 'Selecione',
  searchPlaceholder = 'Buscar',
  emptyText = 'Nenhum resultado.',
  hint,
  error,
  required,
  disabled,
  className
}: ComboboxProps) {
  const id = useId();
  const [aberto, setAberto] = useState(false);
  const selecionado = options.find((o) => o.value === value);
  const descricao =
    [hint && `${id}-dica`, error && `${id}-erro`].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <span id={`${id}-rotulo`} className="text-apoio font-medium text-conteudo">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-erro">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-conteudo-sec"> (opcional)</span>
        )}
      </span>
      {hint && (
        <p id={`${id}-dica`} className="text-legenda text-conteudo-sec">
          {hint}
        </p>
      )}

      <Popover.Root open={aberto} onOpenChange={setAberto}>
        <Popover.Trigger
          disabled={disabled}
          // Nome = rótulo + valor escolhido: "Município, Recife"
          aria-labelledby={`${id}-rotulo ${id}-valor`}
          aria-describedby={descricao}
          aria-invalid={error ? true : undefined}
          aria-required={required}
          className={cn(
            'flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-campo border border-borda-campo bg-superficie px-3 text-left text-corpo text-conteudo',
            'enabled:hover:border-conteudo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
            'disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-erro'
          )}
        >
          <span id={`${id}-valor`} className={cn('truncate', !selecionado && 'text-placeholder')}>
            {selecionado?.label ?? placeholder}
          </span>
          <Icon icon={ChevronsUpDown} size="sm" className="text-conteudo-sec" />
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={4}
            className="z-50 w-(--radix-popover-trigger-width) min-w-56 rounded-campo border border-contorno-suave bg-superficie text-conteudo shadow-media data-[state=open]:animate-surgir motion-reduce:animate-none dark:border-contorno"
          >
            <Command filter={filtrar} loop label={label}>
              <div className="flex items-center gap-2 border-b border-contorno-suave px-3">
                <Icon icon={Search} size="sm" className="text-conteudo-sec" />
                <Command.Input
                  placeholder={searchPlaceholder}
                  className="h-10 w-full bg-transparent text-corpo outline-none placeholder:text-placeholder"
                />
              </div>
              <Command.List className="scroll-area max-h-64 overflow-y-auto p-1">
                <Command.Empty className="px-3 py-6 text-center text-apoio text-conteudo-sec">
                  {emptyText}
                </Command.Empty>
                {options.map((o) => (
                  <Command.Item
                    key={o.value}
                    value={o.value}
                    keywords={[o.label]}
                    onSelect={() => {
                      onValueChange?.(o.value);
                      setAberto(false);
                    }}
                    className="flex min-h-10 cursor-pointer items-center gap-2 rounded-[6px] px-3 py-2 text-apoio select-none data-[selected=true]:bg-marca data-[selected=true]:text-sobre-marca"
                  >
                    <Icon
                      icon={Check}
                      size="sm"
                      className={cn(o.value === value ? 'opacity-100' : 'opacity-0')}
                    />
                    {o.label}
                  </Command.Item>
                ))}
              </Command.List>
            </Command>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {error && (
        <p id={`${id}-erro`} className="flex items-center gap-1 text-apoio text-erro">
          <Icon icon={CircleAlert} size="sm" />
          {error}
        </p>
      )}
    </div>
  );
}
