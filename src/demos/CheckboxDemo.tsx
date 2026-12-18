import { useState } from 'react';
import { Checkbox } from '@/components/Checkbox';
import { FieldSet } from '@/components/Field';

const avisos = ['Pedidos novos', 'Pedidos aprovados', 'Certificados perto de vencer'];

export function CheckboxDemo() {
  const [marcados, setMarcados] = useState<string[]>([avisos[0]]);
  const todos =
    marcados.length === avisos.length ? true : marcados.length === 0 ? false : 'indeterminate';

  return (
    <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
      <FieldSet legend="Avisos por e-mail" hint="Escolha o que você quer receber.">
        <Checkbox
          label="Selecionar todos"
          checked={todos}
          onCheckedChange={(v) => setMarcados(v === true ? avisos : [])}
        />
        <div className="flex flex-col gap-3 border-l-2 border-contorno pl-4">
          {avisos.map((a) => (
            <Checkbox
              key={a}
              label={a}
              checked={marcados.includes(a)}
              onCheckedChange={(v) =>
                setMarcados((m) => (v ? [...m, a] : m.filter((x) => x !== a)))
              }
            />
          ))}
        </div>
      </FieldSet>

      <FieldSet legend="Termos" required error="Aceite os termos para continuar.">
        <Checkbox
          label="Li e aceito os termos de uso"
          description="Inclui as regras de uso das máquinas do governo."
          aria-invalid
          required
        />
        <Checkbox label="Opção indisponível" disabled />
      </FieldSet>
    </div>
  );
}
