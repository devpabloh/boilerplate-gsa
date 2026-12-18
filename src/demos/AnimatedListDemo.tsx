import { useState } from 'react';
import { CircleCheck, FilePlus, MessageSquare, Plus, type LucideIcon } from 'lucide-react';
import { AnimatedList } from '@/components/AnimatedList';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';

type Aviso = { id: number; icone: LucideIcon; titulo: string; texto: string };

const modelos: Omit<Aviso, 'id'>[] = [
  { icone: FilePlus, titulo: 'Novo pedido', texto: 'A Secretaria de Saúde pediu uma máquina.' },
  { icone: MessageSquare, titulo: 'Nova mensagem', texto: 'A equipe respondeu ao seu pedido.' },
  { icone: CircleCheck, titulo: 'Pedido aprovado', texto: 'A máquina fica pronta até amanhã.' }
];
const MAXIMO = 5;

export function AnimatedListDemo() {
  const [avisos, setAvisos] = useState<Aviso[]>(() =>
    modelos.slice(0, 2).map((m, id) => ({ ...m, id }))
  );

  const receber = () =>
    setAvisos((lista) => {
      const id = lista[0].id + modelos.length + 1;
      return [{ ...modelos[id % modelos.length], id }, ...lista].slice(0, MAXIMO);
    });

  return (
    <div className="max-w-md space-y-4">
      <Button variant="outline" onClick={receber}>
        <Icon icon={Plus} size="sm" />
        Simular aviso
      </Button>
      <AnimatedList label="Avisos recentes">
        {avisos.map((a) => (
          <div
            key={a.id}
            className="flex items-start gap-3 rounded-campo border border-contorno bg-superficie p-4"
          >
            <Icon icon={a.icone} className="mt-0.5 shrink-0 text-link" />
            <div>
              <Text className="font-bold">{a.titulo}</Text>
              <Text variant="apoio">{a.texto}</Text>
            </div>
          </div>
        ))}
      </AnimatedList>
    </div>
  );
}
