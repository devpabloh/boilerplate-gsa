import { Field } from '@/components/Field';
import { Textarea } from '@/components/Textarea';

export function TextareaDemo() {
  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Field
        label="Justificativa do pedido"
        hint="Explique para que a máquina será usada."
        required
      >
        <Textarea maxLength={200} placeholder="Ex.: ambiente de homologação do novo portal" />
      </Field>
      <Field label="Observações" error="Escreva pelo menos 10 caracteres.">
        <Textarea defaultValue="Urgente" autoResize={false} />
      </Field>
    </div>
  );
}
