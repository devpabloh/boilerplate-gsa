import { useState } from 'react';
import { useFieldControl } from '@/components/Field/contexto';
import { campoEstilo } from '@/components/Field/estilos';
import { cn } from '@/utils/cn';

/** Avisa o leitor de tela quando faltar isto para o limite (e ao chegar nele). */
const AVISO_RESTANTE = 20;

type TextareaProps = React.ComponentProps<'textarea'> & {
  /** Cresce com o texto (Chrome e Edge; nos outros fica com a altura de `rows`). */
  autoResize?: boolean;
};

/**
 * Texto longo. Com `maxLength`, mostra "120 de 500"; o leitor de tela só ouve o aviso
 * perto do limite, para não anunciar cada tecla.
 */
export function Textarea({
  autoResize = true,
  maxLength,
  rows = 4,
  className,
  onChange,
  ...props
}: TextareaProps) {
  const ligado = useFieldControl(props);
  const controlado = props.value !== undefined;
  const [interno, setInterno] = useState(String(props.defaultValue ?? ''));
  const tamanho = (controlado ? String(props.value) : interno).length;
  const restante = maxLength !== undefined ? maxLength - tamanho : undefined;

  const aviso =
    restante === undefined
      ? ''
      : restante <= 0
        ? `Limite de ${maxLength} caracteres atingido.`
        : restante <= AVISO_RESTANTE
          ? `Restam ${restante} caracteres.`
          : '';

  return (
    <div className="flex flex-col gap-1">
      <textarea
        {...ligado}
        rows={rows}
        maxLength={maxLength}
        onChange={(e) => {
          if (!controlado) setInterno(e.target.value);
          onChange?.(e);
        }}
        className={cn(
          campoEstilo,
          'min-h-20 px-4 py-2 leading-normal',
          autoResize ? 'field-sizing-content max-h-80 resize-none' : 'resize-y',
          className
        )}
      />
      {maxLength !== undefined && (
        <>
          <p
            aria-hidden="true"
            className={cn(
              'self-end text-legenda tabular-nums',
              restante! <= 0 ? 'font-medium text-erro' : 'text-conteudo-sec'
            )}
          >
            {tamanho} de {maxLength}
          </p>
          <span role="status" className="sr-only">
            {aviso}
          </span>
        </>
      )}
    </div>
  );
}
