import { createContext, use } from 'react';

export type FieldContexto = {
  id: string;
  descricao?: string;
  invalido: boolean;
  obrigatorio?: boolean;
};

export const CampoContexto = createContext<FieldContexto | null>(null);

type PropsDeControle = {
  id?: string;
  required?: boolean;
  'aria-describedby'?: string;
  'aria-invalid'?: React.AriaAttributes['aria-invalid'];
};

/**
 * Liga um controle ao <Field> em volta: id do rótulo, dica e erro (aria-describedby),
 * aria-invalid e required. Use em qualquer controle novo para ele funcionar dentro do Field.
 * Fora de um Field, devolve as props como vieram.
 */
export function useFieldControl<P extends PropsDeControle>(props: P): P {
  const campo = use(CampoContexto);
  if (!campo) return props;
  const descricao =
    [props['aria-describedby'], campo.descricao].filter(Boolean).join(' ') || undefined;
  return {
    ...props,
    id: props.id ?? campo.id,
    required: props.required ?? campo.obrigatorio,
    'aria-describedby': descricao,
    'aria-invalid': props['aria-invalid'] ?? (campo.invalido || undefined)
  };
}
