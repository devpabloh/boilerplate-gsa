import { AlignCenter, AlignLeft, AlignRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/Button';
import { ButtonGroup } from '@/components/ButtonGroup';
import { ButtonIcon } from '@/components/ButtonIcon';

export function ButtonGroupDemo() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <ButtonGroup aria-label="Período do relatório">
        <Button variant="outline">Dia</Button>
        <Button variant="outline">Semana</Button>
        <Button variant="outline">Mês</Button>
      </ButtonGroup>

      <ButtonGroup aria-label="Alinhamento do texto">
        <ButtonIcon icon={AlignLeft} variant="outline" aria-label="Alinhar à esquerda" />
        <ButtonIcon icon={AlignCenter} variant="outline" aria-label="Centralizar" />
        <ButtonIcon icon={AlignRight} variant="outline" aria-label="Alinhar à direita" />
      </ButtonGroup>

      <ButtonGroup aria-label="Salvar">
        <Button>Salvar</Button>
        <ButtonIcon
          icon={ChevronDown}
          variant="primary"
          aria-label="Mais opções de salvamento"
          className="border-l border-sobre-marca/40"
        />
      </ButtonGroup>

      <ButtonGroup aria-label="Ordem" orientation="vertical">
        <Button variant="outline">Primeiro</Button>
        <Button variant="outline">Segundo</Button>
        <Button variant="outline">Terceiro</Button>
      </ButtonGroup>
    </div>
  );
}
