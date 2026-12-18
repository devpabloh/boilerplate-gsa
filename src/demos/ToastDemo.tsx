import { useState } from 'react';
import { Button } from '@/components/Button';
import { toast } from '@/components/Toast/fila';
import { Text } from '@/components/Text';

export function ToastDemo() {
  const [arquivados, setArquivados] = useState(0);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          onClick={() => toast({ title: 'Rascunho salvo', tone: 'success' })}
        >
          Salvar rascunho
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setArquivados((n) => n + 1);
            toast({
              title: 'Pedido arquivado',
              description: 'Pedido #4821 foi para Arquivados.',
              action: {
                label: 'Desfazer',
                altText: 'Para desfazer, abra Arquivados e restaure o pedido.',
                onClick: () => setArquivados((n) => n - 1)
              }
            });
          }}
        >
          Arquivar pedido
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast({
              title: 'Conexão perdida',
              description: 'Tentando de novo em 10 segundos.',
              tone: 'danger'
            })
          }
        >
          Simular queda
        </Button>
      </div>
      <Text variant="apoio">Arquivados: {arquivados}</Text>
    </div>
  );
}
