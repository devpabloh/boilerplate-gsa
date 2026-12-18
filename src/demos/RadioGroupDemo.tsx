import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/RadioGroup';
import { Text } from '@/components/Text';

export function RadioGroupDemo() {
  const [plano, setPlano] = useState('padrao');

  return (
    <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
      <div className="space-y-3">
        <RadioGroup
          legend="Tamanho da máquina"
          variant="card"
          value={plano}
          onValueChange={setPlano}
          required
        >
          <RadioGroupItem
            value="pequena"
            label="Pequena"
            description="2 vCPU · 4 GB · para testes"
          />
          <RadioGroupItem
            value="padrao"
            label="Padrão"
            description="4 vCPU · 16 GB · a mais pedida"
          />
          <RadioGroupItem
            value="grande"
            label="Grande"
            description="8 vCPU · 32 GB · exige justificativa"
          />
        </RadioGroup>
        <Text variant="apoio">Escolhido: {plano}</Text>
      </div>
      <div className="space-y-8">
        <RadioGroup legend="Ambiente" orientation="horizontal" defaultValue="homologacao">
          <RadioGroupItem value="desenvolvimento" label="Desenvolvimento" />
          <RadioGroupItem value="homologacao" label="Homologação" />
          <RadioGroupItem value="producao" label="Produção" disabled />
        </RadioGroup>
        <RadioGroup legend="Sistema operacional" error="Escolha o sistema operacional." required>
          <RadioGroupItem value="ubuntu" label="Ubuntu 24.04" />
          <RadioGroupItem value="windows" label="Windows Server 2025" />
        </RadioGroup>
      </div>
    </div>
  );
}
