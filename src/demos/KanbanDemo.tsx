import { useState } from 'react';
import { Badge } from '@/components/Badge';
import { Kanban } from '@/components/Kanban';
import { Text } from '@/components/Text';

const colunas = [
  { id: 'novo', title: 'Novos' },
  { id: 'analise', title: 'Em análise', limit: 2 },
  { id: 'fazendo', title: 'Em andamento', limit: 3 },
  { id: 'pronto', title: 'Entregues' }
];

const iniciais = [
  { id: '1', column: 'novo', title: 'Máquina para o portal da Saúde', orgao: 'Saúde', dias: 1 },
  { id: '2', column: 'novo', title: 'Mais disco no banco de dados', orgao: 'Fazenda', dias: 2 },
  { id: '3', column: 'novo', title: 'Endereço novo na internet', orgao: 'Cultura', dias: 3 },
  { id: '4', column: 'analise', title: 'Cópia de segurança diária', orgao: 'Educação', dias: 4 },
  { id: '5', column: 'analise', title: 'Acesso para equipe externa', orgao: 'Cidades', dias: 6 },
  { id: '6', column: 'fazendo', title: 'Troca de certificado', orgao: 'Fazenda', dias: 2 }
];

export function KanbanDemo() {
  const [cartoes, setCartoes] = useState(iniciais);

  return (
    <div className="space-y-3">
      <Text variant="apoio">Arraste o cartão ou use o botão Mover.</Text>
      <Kanban
        label="Pedidos de infraestrutura"
        columns={colunas}
        cards={cartoes}
        onCardsChange={setCartoes}
        renderCard={(c) => (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge className="px-2">{c.orgao}</Badge>
            <Text variant="legenda">{c.dias === 1 ? 'há 1 dia' : `há ${c.dias} dias`}</Text>
          </div>
        )}
      />
    </div>
  );
}
