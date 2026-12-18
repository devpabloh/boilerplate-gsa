import { useId } from 'react';
import { Checkbox as CheckboxRadix } from 'radix-ui';
import { Check, Minus } from 'lucide-react';
import { cn } from '@/utils/cn';

type CheckboxProps = Omit<React.ComponentProps<typeof CheckboxRadix.Root>, 'children'> & {
  /** Rótulo clicável ao lado da caixa. */
  label: React.ReactNode;
  description?: React.ReactNode;
};

/**
 * Caixa de seleção. Para escolher vários de uma lista, agrupe dentro de um <FieldSet>.
 * `checked="indeterminate"` mostra o estado misto ("Selecionar todos" com parte marcada).
 * Diferente do Switch: a escolha só vale ao enviar o formulário.
 */
export function Checkbox({ label, description, id, className, ...props }: CheckboxProps) {
  const gerado = useId();
  const caixaId = id ?? gerado;

  return (
    <div className={cn('flex items-start gap-3', className)}>
      <CheckboxRadix.Root
        id={caixaId}
        aria-describedby={description ? `${caixaId}-desc` : undefined}
        className={cn(
          // 20px de caixa, mas o rótulo também é clicável: a área de toque fica bem acima de 24px
          'peer mt-0.5 flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border-2 border-borda-campo bg-superficie text-sobre-marca transition-colors',
          'hover:border-conteudo data-[state=checked]:border-link data-[state=checked]:bg-link data-[state=indeterminate]:border-link data-[state=indeterminate]:bg-link',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
          'disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-erro'
        )}
        {...props}
      >
        <CheckboxRadix.Indicator className="group text-superficie">
          <Check
            aria-hidden="true"
            strokeWidth={3}
            className="size-3.5 group-data-[state=indeterminate]:hidden"
          />
          <Minus
            aria-hidden="true"
            strokeWidth={3}
            className="hidden size-3.5 group-data-[state=indeterminate]:block"
          />
        </CheckboxRadix.Indicator>
      </CheckboxRadix.Root>
      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={caixaId}
          className="cursor-pointer text-corpo text-conteudo peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
        >
          {label}
        </label>
        {description && (
          <p id={`${caixaId}-desc`} className="text-apoio text-conteudo-sec">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
