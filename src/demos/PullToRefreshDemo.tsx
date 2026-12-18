import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { ButtonIcon } from '@/components/ButtonIcon';
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from '@/components/Item';
import { PullToRefresh } from '@/components/PullToRefresh';
import { Text } from '@/components/Text';

const hora = new Intl.DateTimeFormat('pt-BR', { timeStyle: 'medium' });

export function PullToRefreshDemo() {
  const [avisos, setAvisos] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({ id: i, texto: `Aviso ${8 - i}` }))
  );
  const [atualizado, setAtualizado] = useState(() => new Date());
  const [carregando, setCarregando] = useState(false);

  async function atualizar() {
    setCarregando(true);
    await new Promise((ok) => setTimeout(ok, 1200));
    setAvisos((a) => [{ id: a.length, texto: `Aviso ${a.length + 1} (novo)` }, ...a]);
    setAtualizado(new Date());
    setCarregando(false);
  }

  return (
    <div className="flex h-96 w-full max-w-sm flex-col overflow-hidden rounded-cartao border border-contorno">
      <div className="flex items-center justify-between border-b border-contorno py-1 pr-1 pl-4">
        <Text variant="apoio">Atualizado às {hora.format(atualizado)}</Text>
        {/* A mesma ação do gesto, para mouse, teclado e quem não consegue arrastar */}
        <ButtonIcon
          icon={RotateCw}
          aria-label="Atualizar avisos"
          loading={carregando}
          onClick={atualizar}
        />
      </div>
      <PullToRefresh label="Avisos" onRefresh={atualizar} className="flex-1">
        <ItemGroup className="p-2">
          {avisos.map((a) => (
            <Item key={a.id} size="sm">
              <ItemContent>
                <ItemTitle>{a.texto}</ItemTitle>
                <ItemDescription>
                  No celular, puxe a lista para baixo para atualizar.
                </ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </PullToRefresh>
    </div>
  );
}
