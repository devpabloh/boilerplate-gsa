import { useState } from 'react';
import { Bold, Italic, Underline } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { ToggleGroup, ToggleGroupItem } from '@/components/ToggleGroup';

export function ToggleGroupDemo() {
  const [periodo, setPeriodo] = useState('semana');

  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="space-y-2">
        <ToggleGroup
          type="single"
          aria-label="Período"
          value={periodo}
          // Em escolha única, clicar no item ativo o desmarca; aqui o período nunca fica vazio
          onValueChange={(v) => v && setPeriodo(v)}
        >
          <ToggleGroupItem value="dia">Dia</ToggleGroupItem>
          <ToggleGroupItem value="semana">Semana</ToggleGroupItem>
          <ToggleGroupItem value="mes">Mês</ToggleGroupItem>
        </ToggleGroup>
        <Text variant="apoio">Período: {periodo}</Text>
      </div>

      <ToggleGroup type="multiple" aria-label="Formatação do texto" defaultValue={['negrito']}>
        <ToggleGroupItem value="negrito" aria-label="Negrito">
          <Icon icon={Bold} />
        </ToggleGroupItem>
        <ToggleGroupItem value="italico" aria-label="Itálico">
          <Icon icon={Italic} />
        </ToggleGroupItem>
        <ToggleGroupItem value="sublinhado" aria-label="Sublinhado">
          <Icon icon={Underline} />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
