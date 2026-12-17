import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/Collapsible';
import { Text } from '@/components/Text';

export function CollapsibleDemo() {
  return (
    <div className="max-w-xl divide-y divide-contorno rounded-cartao border border-contorno">
      <Collapsible>
        <CollapsibleTrigger>Quem pode pedir uma máquina nova?</CollapsibleTrigger>
        <CollapsibleContent>
          <Text variant="apoio" className="text-conteudo">
            Gestores de projeto cadastrados no portal. O pedido passa pela análise da equipe de
            infraestrutura em até 2 dias úteis.
          </Text>
        </CollapsibleContent>
      </Collapsible>
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Quanto tempo leva a entrega?</CollapsibleTrigger>
        <CollapsibleContent>
          <Text variant="apoio" className="text-conteudo">
            Depois de aprovada, a máquina fica pronta em até 5 dias úteis.
          </Text>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
