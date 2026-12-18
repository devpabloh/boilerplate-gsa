import { ChevronDown } from 'lucide-react';
import { useFieldControl } from '@/components/Field/contexto';
import { campoEstilo } from '@/components/Field/estilos';
import { cn } from '@/utils/cn';

type NativeSelectProps = React.ComponentProps<'select'> & {
  /** Primeira opção vazia, como "Selecione". Com `required`, impede enviar sem escolher. */
  placeholder?: string;
};

/**
 * O <select> do navegador, com a aparência do sistema. No celular abre o seletor nativo,
 * o jeito mais rápido de escolher. Prefira-o ao Select customizado, a menos que precise
 * de busca (Combobox) ou de conteúdo rico nas opções.
 */
export function NativeSelect({ placeholder, className, children, ...props }: NativeSelectProps) {
  const ligado = useFieldControl(props);

  return (
    <div className="relative">
      <select
        {...ligado}
        defaultValue={
          props.value === undefined && props.defaultValue === undefined && placeholder
            ? ''
            : props.defaultValue
        }
        className={cn(
          campoEstilo,
          'h-10 cursor-pointer appearance-none bg-superficie pr-10 pl-4',
          className
        )}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-conteudo-sec"
      />
    </div>
  );
}
