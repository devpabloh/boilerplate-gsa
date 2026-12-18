import { createContext, use, useId } from 'react';
import { RadioGroup as RadioRadix } from 'radix-ui';
import { CircleAlert } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

type Variante = 'default' | 'card';
const VarianteContexto = createContext<Variante>('default');

type RadioGroupProps = Omit<React.ComponentProps<typeof RadioRadix.Root>, 'aria-label'> & {
  /** A pergunta. O leitor de tela a lê ao entrar no grupo. */
  legend: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  /** `card`: cada opção numa caixa com borda, boa para opções com descrição. */
  variant?: Variante;
};

/**
 * Escolha única entre poucas opções, todas visíveis (até ~7; mais que isso, Select ou Combobox).
 * Tab entra no grupo, as setas trocam a opção. Prefira já vir com a opção mais comum marcada,
 * a menos que a escolha precise ser consciente.
 */
export function RadioGroup({
  legend,
  hint,
  error,
  required,
  variant = 'default',
  orientation,
  className,
  children,
  ...props
}: RadioGroupProps) {
  const id = useId();
  const descricao =
    [hint && `${id}-dica`, error && `${id}-erro`].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-3">
      <p id={`${id}-legenda`} className="text-apoio font-medium text-conteudo">
        {legend}
        {required ? (
          <span aria-hidden="true" className="text-erro">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-conteudo-sec"> (opcional)</span>
        )}
      </p>
      {hint && (
        <p id={`${id}-dica`} className="-mt-1 text-legenda text-conteudo-sec">
          {hint}
        </p>
      )}
      <VarianteContexto value={variant}>
        <RadioRadix.Root
          aria-labelledby={`${id}-legenda`}
          aria-describedby={descricao}
          aria-invalid={error ? true : undefined}
          required={required}
          orientation={orientation}
          className={cn(
            'flex gap-3',
            orientation === 'horizontal' ? 'flex-row flex-wrap gap-x-6' : 'flex-col',
            className
          )}
          {...props}
        >
          {children}
        </RadioRadix.Root>
      </VarianteContexto>
      {error && (
        <p id={`${id}-erro`} className="flex items-center gap-1 text-legenda font-medium text-erro">
          <Icon icon={CircleAlert} size="sm" />
          {error}
        </p>
      )}
    </div>
  );
}

type RadioGroupItemProps = Omit<React.ComponentProps<typeof RadioRadix.Item>, 'children'> & {
  label: React.ReactNode;
  description?: React.ReactNode;
};

export function RadioGroupItem({
  label,
  description,
  id,
  className,
  ...props
}: RadioGroupItemProps) {
  const variante = use(VarianteContexto);
  const gerado = useId();
  const itemId = id ?? gerado;

  return (
    <div
      className={cn(
        'flex items-start gap-3',
        variante === 'card' &&
          'relative rounded-campo border border-borda-campo p-4 transition-colors hover:border-conteudo has-data-[state=checked]:border-link has-data-[state=checked]:bg-marca-suave',
        className
      )}
    >
      <RadioRadix.Item
        id={itemId}
        aria-describedby={description ? `${itemId}-desc` : undefined}
        className={cn(
          'peer mt-0.5 flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-borda-campo bg-superficie transition-colors',
          'hover:border-conteudo data-[state=checked]:border-link',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
          'disabled:cursor-not-allowed disabled:opacity-50',
          // No cartão, a caixa inteira é clicável (o ::after do botão cobre o cartão)
          variante === 'card' && 'after:absolute after:inset-0 after:rounded-campo'
        )}
        {...props}
      >
        <RadioRadix.Indicator className="size-2.5 rounded-full bg-link" />
      </RadioRadix.Item>
      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={itemId}
          className="cursor-pointer text-corpo text-conteudo peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
        >
          {label}
        </label>
        {description && (
          <p id={`${itemId}-desc`} className="text-apoio text-conteudo-sec">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
