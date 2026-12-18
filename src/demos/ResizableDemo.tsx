import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/Resizable';

const painel = 'flex h-full items-center justify-center p-4 text-apoio text-conteudo-sec';

export function ResizableDemo() {
  return (
    <div className="h-72 max-w-3xl overflow-hidden rounded-cartao border border-contorno">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="arquivos" defaultSize="30" minSize="20" collapsible collapsedSize="0">
          <div className={painel}>Lista de arquivos</div>
        </ResizablePanel>
        <ResizableHandle aria-label="Redimensionar lista de arquivos" />
        <ResizablePanel id="principal" minSize="30">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel id="editor" defaultSize="65" minSize="25">
              <div className={painel}>Editor</div>
            </ResizablePanel>
            <ResizableHandle aria-label="Redimensionar terminal" />
            <ResizablePanel id="terminal" minSize="20">
              <div className={painel}>Terminal</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
