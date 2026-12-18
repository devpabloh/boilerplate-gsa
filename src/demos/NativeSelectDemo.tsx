import { Field } from '@/components/Field';
import { NativeSelect } from '@/components/NativeSelect';

export function NativeSelectDemo() {
  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Field label="Região de desenvolvimento" required>
        <NativeSelect placeholder="Selecione a região" required>
          <option value="rmr">Região Metropolitana</option>
          <option value="mata">Zona da Mata</option>
          <option value="agreste">Agreste</option>
          <option value="sertao">Sertão</option>
        </NativeSelect>
      </Field>
      <Field label="Prioridade" error="Escolha a prioridade do pedido.">
        <NativeSelect defaultValue="media">
          <optgroup label="Normal">
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
          </optgroup>
          <optgroup label="Precisa de justificativa">
            <option value="alta">Alta</option>
          </optgroup>
        </NativeSelect>
      </Field>
    </div>
  );
}
