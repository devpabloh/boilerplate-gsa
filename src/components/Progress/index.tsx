import { useId } from 'react';
import { Progress as ProgressRadix } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const barraVariants = cva(
  'h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none',
  {
    variants: {
      tone: {
        default: 'bg-link',
        success: 'bg-sucesso',
        danger: 'bg-erro'
      }
    },
    defaultVariants: { tone: 'default' }
  }
);

type ProgressProps = VariantProps<typeof barraVariants> & {
  /** O que está progredindo. Vira o nome acessível da barra. */
  label: string;
  /** 0 a `max`. `null`: tempo desconhecido (a barra corre de um lado a outro). */
  value: number | null;
  max?: number;
  /** Texto do valor. Padrão: porcentagem ("45%"). Ex.: (v, m) => `${v} de ${m} arquivos`. */
  formatValue?: (value: number, max: number) => string;
  /** Some com o rótulo visível (o nome acessível continua). */
  hideLabel?: boolean;
  className?: string;
};

/**
 * Barra de progresso de uma operação longa. O valor aparece em texto, não só na barra.
 * Não use para medir capacidade (disco, cota): isso é um medidor, não progresso.
 */
export function Progress({
  label,
  value,
  max = 100,
  formatValue,
  hideLabel,
  tone,
  className
}: ProgressProps) {
  const id = useId();
  const porcento = value === null ? 0 : Math.round((Math.min(value, max) / max) * 100);
  const texto = value === null ? undefined : formatValue ? formatValue(value, max) : `${porcento}%`;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div
        className={cn(
          'flex items-baseline justify-between gap-4 text-apoio',
          hideLabel && 'sr-only'
        )}
      >
        <span id={id} className="font-medium text-conteudo">
          {label}
        </span>
        {/* O valor já sai no aria-valuetext da barra: aqui é só visual */}
        {texto && (
          <span aria-hidden="true" className="text-conteudo-sec tabular-nums">
            {texto}
          </span>
        )}
      </div>
      <ProgressRadix.Root
        value={value}
        max={max}
        getValueLabel={() => texto ?? 'Em andamento'}
        aria-labelledby={id}
        aria-valuetext={texto}
        className="relative h-2 w-full overflow-hidden rounded-full bg-contorno"
      >
        <ProgressRadix.Indicator
          className={cn(
            barraVariants({ tone }),
            value === null &&
              'absolute w-1/3 animate-vaivem motion-reduce:w-full motion-reduce:animate-pulse'
          )}
          style={value === null ? undefined : { width: `${porcento}%` }}
        />
      </ProgressRadix.Root>
    </div>
  );
}
