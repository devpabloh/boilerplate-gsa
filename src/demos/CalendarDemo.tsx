import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { Calendar } from '@/components/Calendar';
import { Text } from '@/components/Text';
import { formatarData } from '@/utils/datas';

const hoje = new Date(2026, 11, 17);

export function CalendarDemo() {
  const [dia, setDia] = useState<Date | undefined>(hoje);
  const [ferias, setFerias] = useState<DateRange | undefined>({
    from: new Date(2027, 0, 4),
    to: new Date(2027, 0, 15)
  });

  const dias = ferias?.from && ferias.to ? Math.round((+ferias.to - +ferias.from) / 864e5) + 1 : 0;

  return (
    <div className="flex flex-wrap gap-10">
      <div className="space-y-2">
        <Calendar mode="single" selected={dia} onSelect={setDia} defaultMonth={hoje} />
        <Text variant="apoio" role="status">
          {dia ? `Dia escolhido: ${formatarData(dia)}` : 'Nenhum dia escolhido'}
        </Text>
      </div>
      <div className="space-y-2">
        <Calendar
          mode="range"
          selected={ferias}
          onSelect={setFerias}
          defaultMonth={new Date(2027, 0, 1)}
          numberOfMonths={2}
          disabled={{ before: hoje }}
        />
        <Text variant="apoio" role="status">
          {ferias?.from && ferias.to
            ? `Férias: ${formatarData(ferias.from)} a ${formatarData(ferias.to)} (${dias} dias)`
            : 'Escolha o primeiro e o último dia das férias.'}
        </Text>
      </div>
    </div>
  );
}
