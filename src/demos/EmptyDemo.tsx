import { CircleCheck, FolderPlus, SearchX } from 'lucide-react';
import { Button } from '@/components/Button';
import { Empty, EmptyContent, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/Empty';

export function EmptyDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Empty>
        <EmptyMedia icon={FolderPlus} />
        <EmptyTitle as="h3">Nenhum projeto ainda</EmptyTitle>
        <EmptyDescription>
          Os projetos reúnem as máquinas e os recursos de uma aplicação.
        </EmptyDescription>
        <EmptyContent>
          <Button>Cadastrar projeto</Button>
        </EmptyContent>
      </Empty>

      <Empty>
        <EmptyMedia icon={SearchX} />
        <EmptyTitle as="h3">Nenhum resultado para “atlas”</EmptyTitle>
        <EmptyDescription>Confira a grafia ou tire algum filtro.</EmptyDescription>
        <EmptyContent>
          <Button variant="outline">Limpar filtros</Button>
        </EmptyContent>
      </Empty>

      <Empty>
        <EmptyMedia icon={CircleCheck} />
        <EmptyTitle as="h3">Nenhuma pendência</EmptyTitle>
        <EmptyDescription>Todos os pedidos foram analisados.</EmptyDescription>
      </Empty>
    </div>
  );
}
