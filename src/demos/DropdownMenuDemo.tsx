import { useState } from 'react';
import { Copy, LogOut, MoreHorizontal, Pencil, Trash2, User } from 'lucide-react';
import { Avatar } from '@/components/Avatar';
import { ButtonIcon } from '@/components/ButtonIcon';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger
} from '@/components/DropdownMenu';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';

export function DropdownMenuDemo() {
  const [acao, setAcao] = useState('');
  const [colunas, setColunas] = useState({ ip: true, sistema: false });
  const [ordem, setOrdem] = useState('nome');

  return (
    <div className="flex flex-wrap items-center gap-6">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <ButtonIcon
            icon={MoreHorizontal}
            variant="outline"
            aria-label="Ações da máquina srv-app-01"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={() => setAcao('Editar')}>
            <Icon icon={Pencil} size="sm" /> Editar
            <DropdownMenuShortcut>Ctrl+E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setAcao('Duplicar')}>
            <Icon icon={Copy} size="sm" /> Duplicar
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Mover para</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem onSelect={() => setAcao('Mover para Homologação')}>
                Homologação
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setAcao('Mover para Produção')}>
                Produção
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem disabled>Reiniciar (desligada)</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="danger" onSelect={() => setAcao('Excluir')}>
            <Icon icon={Trash2} size="sm" /> Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco">
          <Avatar name="Ana Beatriz Lima" />
          <span className="sr-only">Menu da conta</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Ana Beatriz Lima</DropdownMenuLabel>
          <DropdownMenuItem>
            <Icon icon={User} size="sm" /> Meu perfil
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Colunas da tabela</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={colunas.ip}
            onCheckedChange={(v) => setColunas((c) => ({ ...c, ip: v }))}
            onSelect={(e) => e.preventDefault()}
          >
            Endereço IP
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={colunas.sistema}
            onCheckedChange={(v) => setColunas((c) => ({ ...c, sistema: v }))}
            onSelect={(e) => e.preventDefault()}
          >
            Sistema operacional
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Ordenar por</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={ordem} onValueChange={setOrdem}>
            <DropdownMenuRadioItem value="nome">Nome</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="data">Data de criação</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="danger">
            <Icon icon={LogOut} size="sm" /> Sair
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Text variant="apoio" role="status">
        {acao && `Ação: ${acao}. `}Colunas:{' '}
        {[colunas.ip && 'IP', colunas.sistema && 'Sistema'].filter(Boolean).join(', ') || 'nenhuma'}
        . Ordem: {ordem}.
      </Text>
    </div>
  );
}
