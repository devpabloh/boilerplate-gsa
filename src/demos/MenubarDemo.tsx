import { useState } from 'react';
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger
} from '@/components/Menubar';
import { Text } from '@/components/Text';

export function MenubarDemo() {
  const [acao, setAcao] = useState('');
  const [regua, setRegua] = useState(true);
  const [zoom, setZoom] = useState('100');

  return (
    <div className="space-y-3">
      <Menubar aria-label="Editor de documentos">
        <MenubarMenu>
          <MenubarTrigger>Arquivo</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setAcao('Novo documento')}>
              Novo documento <MenubarShortcut>Ctrl+N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onSelect={() => setAcao('Abrir')}>
              Abrir… <MenubarShortcut>Ctrl+O</MenubarShortcut>
            </MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger>Exportar como</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem onSelect={() => setAcao('Exportar PDF')}>PDF</MenubarItem>
                <MenubarItem onSelect={() => setAcao('Exportar DOCX')}>Word (.docx)</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem onSelect={() => setAcao('Imprimir')}>
              Imprimir <MenubarShortcut>Ctrl+P</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Editar</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setAcao('Desfazer')}>
              Desfazer <MenubarShortcut>Ctrl+Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem disabled>
              Refazer <MenubarShortcut>Ctrl+Y</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem variant="danger" onSelect={() => setAcao('Apagar tudo')}>
              Apagar tudo
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Exibir</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem checked={regua} onCheckedChange={setRegua}>
              Régua
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
              <MenubarRadioItem value="75">75%</MenubarRadioItem>
              <MenubarRadioItem value="100">100%</MenubarRadioItem>
              <MenubarRadioItem value="150">150%</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <Text variant="apoio" role="status">
        {acao && `Ação: ${acao}. `}Régua {regua ? 'visível' : 'oculta'}, zoom {zoom}%.
      </Text>
    </div>
  );
}
