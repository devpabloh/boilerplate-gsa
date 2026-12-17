import { useId, useState } from 'react';
import { cn } from '@/utils/cn';

type SliderProps = Omit<
  React.ComponentProps<'input'>,
  'type' | 'value' | 'defaultValue' | 'size' | 'min' | 'max' | 'step'
> & {
  /** Sempre visível: diz o que o slider controla. */
  label: string;
  hint?: string;
  min?: number;
  max?: number;
  step?: number;
  /** Controlado: o valor vem de fora e muda por `onValueChange`. */
  value?: number;
  /** Não controlado: só o valor inicial. */
  defaultValue?: number;
  onValueChange?: (valor: number) => void;
  /**
   * Formata o valor para a tela e para o leitor de tela. Ex.: (v) => `${v} GB`.
   * Sem isso, o leitor de tela diria só "50", sem a unidade.
   */
  formatValue?: (valor: number) => string;
  /** Mostra o valor atual ao lado do rótulo. */
  showValue?: boolean;
  /** Mostra o mínimo e o máximo abaixo do trilho. */
  showLimits?: boolean;
};

export function Slider({
  label,
  hint,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onValueChange,
  onChange,
  formatValue = (v) => v.toLocaleString('pt-BR'),
  showValue = true,
  showLimits = false,
  id,
  className,
  'aria-describedby': describedByExterno,
  ...props
}: SliderProps) {
  const idGerado = useId();
  const inputId = id ?? idGerado;
  const hintId = `${inputId}-dica`;

  // Guarda o valor quando não controlado, para atualizar o número e o preenchimento
  const [interno, setInterno] = useState(defaultValue ?? min);
  const atual = value ?? interno;
  const progresso = max > min ? ((atual - min) / (max - min)) * 100 : 0;

  function mudar(evento: React.ChangeEvent<HTMLInputElement>) {
    const novo = Number(evento.target.value);
    if (value === undefined) setInterno(novo);
    onValueChange?.(novo);
    onChange?.(evento);
  }

  const describedBy = [describedByExterno, hint && hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={inputId} className="text-apoio font-medium text-conteudo">
          {label}
        </label>
        {showValue && (
          // <output> é a tag do HTML para o resultado de um controle
          <output htmlFor={inputId} className="text-apoio font-semibold text-conteudo tabular-nums">
            {formatValue(atual)}
          </output>
        )}
      </div>

      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={atual}
        onChange={mudar}
        aria-valuetext={formatValue(atual)}
        aria-describedby={describedBy}
        className="slider"
        style={{ '--progresso': `${progresso}%` } as React.CSSProperties}
        {...props}
      />

      {showLimits && (
        <div aria-hidden="true" className="flex justify-between text-legenda text-conteudo-sec">
          <span>{formatValue(min)}</span>
          <span>{formatValue(max)}</span>
        </div>
      )}

      {hint && (
        <p id={hintId} className="text-legenda text-conteudo-sec">
          {hint}
        </p>
      )}
    </div>
  );
}
