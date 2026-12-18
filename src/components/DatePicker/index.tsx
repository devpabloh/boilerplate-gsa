import { useId, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { ptBR } from 'react-day-picker/locale';
import { Popover } from 'radix-ui';
import { CalendarDays, CircleAlert } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';
import { formatarData, lerData, mascararData } from '@/utils/datas';

type DatePickerProps = {
  label: string;
  value?: Date;
  onValueChange?: (data: Date | undefined) => void;
  /** Datas fora do intervalo ficam desabilitadas no calendário e recusadas ao digitar. */
  min?: Date;
  max?: Date;
  hint?: string;
  /** Erro vindo de fora (validação do formulário). Erros de digitação o próprio campo mostra. */
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

const botaoNav =
  'inline-flex size-9 cursor-pointer items-center justify-center rounded-campo text-link hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-not-allowed disabled:opacity-40';

/**
 * Campo de data: digita dd/mm/aaaa (as barras entram sozinhas) ou escolhe no calendário.
 * Digitar é essencial para datas distantes, como nascimento.
 */
export function DatePicker({
  label,
  value,
  onValueChange,
  min,
  max,
  hint,
  error,
  required,
  disabled,
  className
}: DatePickerProps) {
  const id = useId();
  const [texto, setTexto] = useState(value ? formatarData(value) : '');
  const [erroDigitado, setErroDigitado] = useState('');
  const [aberto, setAberto] = useState(false);
  const [valorAnterior, setValorAnterior] = useState(value);

  // Valor mudou por fora (ou pelo calendário): atualiza o texto, sem efeito colateral
  if (value !== valorAnterior) {
    setValorAnterior(value);
    setTexto(value ? formatarData(value) : '');
  }

  const erro = erroDigitado || error;
  const dica = hint ?? 'Use o formato dd/mm/aaaa.';
  const descricao = [`${id}-dica`, erro && `${id}-erro`].filter(Boolean).join(' ');

  function validar(t: string) {
    if (!t) {
      setErroDigitado('');
      onValueChange?.(undefined);
      return;
    }
    const data = lerData(t);
    if (!data) return setErroDigitado('Data inválida. Use o formato dd/mm/aaaa.');
    if ((min && data < min) || (max && data > max)) {
      const faixa = [min && `a partir de ${formatarData(min)}`, max && `até ${formatarData(max)}`];
      return setErroDigitado(`Escolha uma data ${faixa.filter(Boolean).join(' e ')}.`);
    }
    setErroDigitado('');
    onValueChange?.(data);
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-apoio font-medium text-conteudo">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-erro">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-conteudo-sec"> (opcional)</span>
        )}
      </label>
      <p id={`${id}-dica`} className="text-legenda text-conteudo-sec">
        {dica}
      </p>

      <Popover.Root open={aberto} onOpenChange={setAberto}>
        <div className="flex gap-2">
          <input
            id={id}
            value={texto}
            onChange={(e) => setTexto(mascararData(e.target.value))}
            onBlur={(e) => validar(e.target.value)}
            inputMode="numeric"
            placeholder="dd/mm/aaaa"
            maxLength={10}
            required={required}
            disabled={disabled}
            aria-invalid={erro ? true : undefined}
            aria-describedby={descricao}
            className="h-10 w-40 rounded-campo border border-borda-campo bg-superficie px-3 text-corpo text-conteudo tabular-nums placeholder:text-placeholder enabled:hover:border-conteudo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-erro"
          />
          <Popover.Trigger
            disabled={disabled}
            aria-label={`Escolher ${label.toLowerCase()} no calendário`}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-campo border border-borda-campo text-link enabled:hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon icon={CalendarDays} />
          </Popover.Trigger>
        </div>

        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={4}
            aria-label={`Calendário: ${label}`}
            className="z-50 rounded-cartao border border-contorno-suave bg-superficie p-3 text-conteudo shadow-media data-[state=open]:animate-surgir motion-reduce:animate-none dark:border-contorno"
          >
            <DayPicker
              mode="single"
              locale={ptBR}
              selected={value}
              defaultMonth={value ?? max ?? undefined}
              onSelect={(data) => {
                setErroDigitado('');
                onValueChange?.(data);
                setAberto(false);
              }}
              startMonth={min}
              endMonth={max}
              disabled={[min && { before: min }, max && { after: max }].filter(
                (x) => x !== undefined
              )}
              captionLayout="dropdown"
              autoFocus
              classNames={{
                root: 'relative',
                months: 'flex flex-col',
                month: 'flex flex-col gap-3',
                month_caption: 'flex h-9 items-center pr-20',
                caption_label: 'flex items-center gap-1 text-apoio font-semibold capitalize',
                dropdowns: 'flex items-center gap-2',
                dropdown_root:
                  'relative inline-flex h-9 items-center rounded-campo border border-borda-campo px-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foco',
                dropdown: 'absolute inset-0 cursor-pointer opacity-0',
                nav: 'absolute top-0 right-0 flex gap-1',
                button_previous: botaoNav,
                button_next: botaoNav,
                chevron: 'size-4 fill-current',
                month_grid: 'border-collapse',
                weekdays: 'flex',
                weekday: 'w-10 pb-1 text-legenda font-medium text-conteudo-sec',
                week: 'flex',
                // Largura fixa: os dias escondidos do mês vizinho são células vazias e sumiriam no flex
                day: 'w-10 p-0 text-center',
                day_button:
                  'size-10 cursor-pointer rounded-campo text-apoio tabular-nums hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
                selected:
                  '[&>button]:bg-marca [&>button]:text-sobre-marca [&>button]:hover:bg-marca-forte',
                today: '[&>button]:font-bold [&>button]:underline [&>button]:underline-offset-4',
                outside: 'text-conteudo-sec',
                disabled:
                  '[&>button]:cursor-not-allowed [&>button]:opacity-40 [&>button]:hover:bg-transparent'
              }}
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {erro && (
        <p id={`${id}-erro`} className="flex items-center gap-1 text-apoio text-erro">
          <Icon icon={CircleAlert} size="sm" />
          {erro}
        </p>
      )}
    </div>
  );
}
