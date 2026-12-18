import { Component } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Button } from '@/components/Button';
import { Empty, EmptyContent, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/Empty';

/**
 * Segura o erro de uma tela para o resto do sistema continuar de pé. Pega erro de
 * renderização e falha ao baixar a página (conexão caiu, versão nova publicada).
 * Não pega erro de clique nem de requisição: esses precisam de tratamento próprio.
 * Dê uma `key` que mude com a rota, para o erro sumir ao navegar.
 */
export class ErrorBoundary extends Component<{ children: React.ReactNode }, { erro: boolean }> {
  state = { erro: false };

  static getDerivedStateFromError() {
    return { erro: true };
  }

  render() {
    if (!this.state.erro) return this.props.children;

    return (
      <div role="alert" className="p-8">
        <Empty>
          <EmptyMedia icon={TriangleAlert} />
          <EmptyTitle as="h2">Não foi possível abrir esta página</EmptyTitle>
          <EmptyDescription>
            Confira sua conexão e recarregue. Se continuar, avise o suporte do sistema.
          </EmptyDescription>
          <EmptyContent>
            <Button onClick={() => window.location.reload()}>Recarregar página</Button>
          </EmptyContent>
        </Empty>
      </div>
    );
  }
}
