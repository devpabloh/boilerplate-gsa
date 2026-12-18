import { useState } from 'react';
import { Copy, FolderInput, Pencil, Trash2 } from 'lucide-react';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger
} from '@/components/ContextMenu';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';

export function ContextMenuDemo() {
  const [acao, setAcao] = useState('');

  return (
    <div className="space-y-3">
      <ContextMenu>
        <ContextMenuTrigger
          // tabIndex: o teclado também chega aqui e abre o menu com Shift+F10
          tabIndex={0}
          className="flex h-40 max-w-xl items-center justify-center rounded-cartao border-2 border-dashed border-contorno text-center text-apoio text-conteudo-sec"
        >
          Clique com o botão direito aqui
          <br />
          (no celular, toque e segure; no teclado, Shift+F10)
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onSelect={() => setAcao('Renomear')}>
            <Icon icon={Pencil} size="sm" /> Renomear
            <ContextMenuShortcut>F2</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem onSelect={() => setAcao('Copiar')}>
            <Icon icon={Copy} size="sm" /> Copiar
            <ContextMenuShortcut>Ctrl+C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <Icon icon={FolderInput} size="sm" /> Mover para
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem onSelect={() => setAcao('Mover para Documentos')}>
                Documentos
              </ContextMenuItem>
              <ContextMenuItem onSelect={() => setAcao('Mover para Arquivados')}>
                Arquivados
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuItem variant="danger" onSelect={() => setAcao('Excluir')}>
            <Icon icon={Trash2} size="sm" /> Excluir
            <ContextMenuShortcut>Del</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <Text variant="apoio" role="status">
        {acao && `Ação: ${acao}`}
      </Text>
    </div>
  );
}
