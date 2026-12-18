import { useState } from 'react';
import { DatePicker } from '@/components/DatePicker';
import { Text } from '@/components/Text';
import { formatarData } from '@/utils/datas';

const hoje = new Date();
const daqui90 = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + 90);

export function DatePickerDemo() {
  const [nascimento, setNascimento] = useState<Date>();
  const [entrega, setEntrega] = useState<Date>();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-8">
        <DatePicker
          label="Data de nascimento"
          value={nascimento}
          onValueChange={setNascimento}
          min={new Date(1900, 0, 1)}
          max={hoje}
          required
        />
        <DatePicker
          label="Prazo de entrega"
          hint="Até 90 dias a partir de hoje. Formato dd/mm/aaaa."
          value={entrega}
          onValueChange={setEntrega}
          min={hoje}
          max={daqui90}
        />
      </div>
      <Text variant="apoio" role="status">
        Nascimento: {nascimento ? formatarData(nascimento) : '—'} · Entrega:{' '}
        {entrega ? formatarData(entrega) : '—'}
      </Text>
    </div>
  );
}
