import { useLocation } from 'react-router';
import { CodeBlock } from '@/components/CodeBlock';
import { OpenInAppButton, ShareLinkButton } from '@/components/DeepLink';
import { Pagination } from '@/components/Pagination';
import { Text } from '@/components/Text';
import { ToggleGroup, ToggleGroupItem } from '@/components/ToggleGroup';
import { useUrlState } from '@/hooks/useUrlState';

export function DeepLinkDemo() {
  const [status, setStatus] = useUrlState('status', 'todos');
  // Página vira passo do histórico: o "Voltar" do navegador volta a página
  const [pagina, setPagina] = useUrlState('pagina', '1', { replace: false });
  const { pathname, search, hash } = useLocation();

  return (
    <div className="max-w-2xl space-y-4">
      <Text variant="apoio">
        Os filtros ficam na URL: recarregue a página ou abra o link em outra aba e a tela volta
        igual.
      </Text>
      <div className="flex flex-wrap items-center gap-4">
        <ToggleGroup
          type="single"
          aria-label="Situação das máquinas"
          value={status}
          onValueChange={(v) => {
            if (!v) return;
            setStatus(v);
            setPagina('1');
          }}
        >
          <ToggleGroupItem value="todos">Todas</ToggleGroupItem>
          <ToggleGroupItem value="ativas">Ativas</ToggleGroupItem>
          <ToggleGroupItem value="paradas">Paradas</ToggleGroupItem>
        </ToggleGroup>
        <Pagination
          page={Number(pagina)}
          totalPages={5}
          onPageChange={(p) => setPagina(String(p))}
        />
      </div>
      <CodeBlock
        title="Endereço desta tela"
        highlight={false}
        code={`${pathname}${search}${hash}`}
      />
      <div className="flex flex-wrap gap-3">
        <ShareLinkButton title="Máquinas do projeto" />
        <OpenInAppButton
          appUrl={`govpe://maquinas${search}`}
          fallbackUrl="#app-nao-instalado"
          variant="ghost"
        />
      </div>
      {hash === '#app-nao-instalado' && (
        <Text variant="apoio" role="status">
          O app não abriu, então caímos no endereço alternativo (aqui, #app-nao-instalado; no
          projeto real, a loja ou a versão web).
        </Text>
      )}
    </div>
  );
}
