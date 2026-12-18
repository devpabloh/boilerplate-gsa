import { Field } from '@/components/Field';
import { Input } from '@/components/Input';

type InputTextProps = Omit<React.ComponentProps<typeof Input>, 'size'> & {
  /** Sempre visível. O placeholder é só exemplo de preenchimento, nunca o rótulo. */
  label: string;
  /** Orientação de preenchimento, exibida abaixo do rótulo. */
  hint?: string;
  /** Mensagem de erro: diga como corrigir. Ex.: "Digite os 11 números do CPF." */
  error?: string;
};

/** Atalho para o caso mais comum: <Field> com um <Input> dentro. */
export function InputText({ label, hint, error, id, required, ...props }: InputTextProps) {
  return (
    <Field label={label} hint={hint} error={error} required={required} id={id}>
      <Input {...props} />
    </Field>
  );
}
