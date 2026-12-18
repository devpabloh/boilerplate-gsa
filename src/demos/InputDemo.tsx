import { Field } from '@/components/Field';
import { Input } from '@/components/Input';

export function InputDemo() {
  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Field label="CPF" hint="Só os números, com ou sem pontos." required>
        <Input inputMode="numeric" autoComplete="off" placeholder="000.000.000-00" />
      </Field>
      <Field label="Telefone celular">
        <Input type="tel" autoComplete="tel-national" placeholder="(81) 99999-9999" />
      </Field>
      <Field label="Matrícula" hint="Não dá para alterar.">
        <Input readOnly defaultValue="123.456-7" />
      </Field>
      <Field label="Órgão">
        <Input disabled defaultValue="ATI" />
      </Field>
      <Field label="Busca rápida">
        <Input size="sm" type="search" placeholder="Pequeno (sm)" />
      </Field>
      <Field label="Nome do projeto">
        <Input size="lg" placeholder="Grande (lg)" />
      </Field>
    </div>
  );
}
