import { useId } from 'react';
import { CircleAlert } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

type InputTextProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  /** Sempre visível. O placeholder é só exemplo de preenchimento, nunca o rótulo. */
  label: string;
  /** Orientação de preenchimento, exibida abaixo do campo. */
  hint?: string;
  /** Mensagem de erro: diga como corrigir. Ex.: "Digite os 11 números do CPF." */
  error?: string;
};

export function InputText({
  label,
  hint,
  error,
  id,
  required,
  className,
  'aria-describedby': describedByExterno,
  ...props
}: InputTextProps) {
  const idGerado = useId();
  const inputId = id ?? idGerado;
  const hintId = `${inputId}-dica`;
  const errorId = `${inputId}-erro`;

  // Liga o campo aos textos de apoio: o leitor de tela lê a dica e o erro ao focar o campo
  const describedBy =
    [describedByExterno, hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-apoio font-medium text-conteudo">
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

      <input
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          // 16px de fonte: abaixo disso, o Safari do iPhone dá zoom ao focar o campo
          'h-10 w-full rounded-campo border border-borda-campo bg-transparent px-4 text-corpo text-conteudo',
          'transition-colors placeholder:text-placeholder enabled:hover:border-conteudo',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'aria-invalid:border-erro',
          className
        )}
        {...props}
      />

      {hint && (
        <p id={hintId} className="text-legenda text-conteudo-sec">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="flex items-center gap-1 text-legenda font-medium text-erro">
          <Icon icon={CircleAlert} size="sm" />
          {error}
        </p>
      )}
    </div>
  );
}
