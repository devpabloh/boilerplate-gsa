import { useState } from 'react';
import { FilePlus, FileText, LayoutDashboard, LogOut, Moon, Server } from 'lucide-react';
import { Button } from '@/components/Button';
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator
} from '@/components/Command';
import { Text } from '@/components/Text';

export function CommandDemo() {
  const [aberto, setAberto] = useState(false);
  const [ultimo, setUltimo] = useState('');

  const escolher = (acao: string) => {
    setUltimo(acao);
    setAberto(false);
  };

  const itens = (
    <>
      <CommandEmpty>Nada encontrado. Tente outro termo.</CommandEmpty>
      <CommandGroup heading="Ir para">
        <CommandItem onSelect={() => escolher('Painel')}>
          <LayoutDashboard aria-hidden="true" />
          Painel
        </CommandItem>
        <CommandItem keywords={['vm', 'servidor']} onSelect={() => escolher('Máquinas virtuais')}>
          <Server aria-hidden="true" />
          Máquinas virtuais
        </CommandItem>
        <CommandItem keywords={['pdf', 'exportar']} onSelect={() => escolher('Relatórios')}>
          <FileText aria-hidden="true" />
          Relatórios
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Ações">
        <CommandItem onSelect={() => escolher('Novo pedido')}>
          <FilePlus aria-hidden="true" />
          Novo pedido
        </CommandItem>
        <CommandItem keywords={['escuro', 'dark']} onSelect={() => escolher('Alternar tema')}>
          <Moon aria-hidden="true" />
          Alternar tema
        </CommandItem>
        <CommandItem disabled>
          <LogOut aria-hidden="true" />
          Sair (indisponível na demonstração)
        </CommandItem>
      </CommandGroup>
    </>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        <Button variant="outline" onClick={() => setAberto(true)}>
          Abrir janela de busca
        </Button>
        <Text variant="apoio" role="status">
          {ultimo && `Escolhido: ${ultimo}`}
        </Text>
        {/* Sem atalho: nesta página, o Ctrl+K é do exemplo CommandPalette */}
        <CommandDialog open={aberto} onOpenChange={setAberto} shortcut={false}>
          <CommandInput placeholder="Buscar página ou ação..." />
          <CommandList>{itens}</CommandList>
        </CommandDialog>
      </div>
      <Command label="Busca na página" className="rounded-cartao border border-contorno">
        <CommandInput placeholder="Filtrar (fixo na página)..." />
        <CommandList className="max-h-56">{itens}</CommandList>
      </Command>
    </div>
  );
}
