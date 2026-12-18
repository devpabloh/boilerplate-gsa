import { useState } from 'react';
import { Search, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/Button';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut
} from '@/components/Command';
import { Icon } from '@/components/Icons';
import { Kbd, KbdGroup } from '@/components/Kbd';
import { cn } from '@/utils/cn';

// Paleta de comandos pronta: botão, atalho Ctrl+K (⌘K no Mac), busca e últimos usados.
// Recebe as ações como dados. Para montar uma diferente, use as peças de @/components/Command.
// Tenha só uma por página, senão as duas abrem com o mesmo atalho. E ela é um caminho mais
// rápido, nunca o único: toda ação daqui precisa existir também na tela.

export type CommandAction = {
  id: string;
  label: string;
  icon?: LucideIcon;
  /** Outras palavras que também acham a ação, como "vm" para "Máquinas virtuais". */
  keywords?: string[];
  /** Texto do atalho à direita. Só informa: registre a tecla em outro lugar. */
  shortcut?: string;
  disabled?: boolean;
  onSelect: () => void;
};

export type CommandActionGroup = { heading: string; actions: CommandAction[] };

type CommandPaletteProps = {
  groups: CommandActionGroup[];
  /** Texto do botão e nome da janela. */
  label?: string;
  placeholder?: string;
  /** Quantas ações recentes mostrar no topo. 0 desliga. */
  recentLimit?: number;
  className?: string;
};

const ehMac = /mac|iphone|ipad/i.test(navigator.userAgent);

export function CommandPalette({
  groups,
  label = 'Buscar página ou ação',
  placeholder = 'Digite o que procura',
  recentLimit = 3,
  className
}: CommandPaletteProps) {
  const [aberta, setAberta] = useState(false);
  const [busca, setBusca] = useState('');
  const [recentes, setRecentes] = useState<string[]>([]);

  const mudarAberta = (abrir: boolean) => {
    setAberta(abrir);
    setBusca('');
  };

  const escolher = (acao: CommandAction) => {
    setRecentes((r) => [acao.id, ...r.filter((id) => id !== acao.id)].slice(0, recentLimit));
    mudarAberta(false);
    acao.onSelect();
  };

  const todas = groups.flatMap((g) => g.actions);
  // Some durante a busca: a ação já aparece no grupo dela e viria repetida
  const usadas = busca ? [] : recentes.flatMap((id) => todas.find((a) => a.id === id) ?? []);

  const item = (acao: CommandAction, prefixo = '') => (
    <CommandItem
      key={prefixo + acao.id}
      // O value precisa ser único na lista; a busca olha para o nome, que vai nas keywords
      value={prefixo + acao.id}
      keywords={[acao.label, ...(acao.keywords ?? [])]}
      disabled={acao.disabled}
      onSelect={() => escolher(acao)}
    >
      {acao.icon && <acao.icon aria-hidden="true" />}
      {acao.label}
      {acao.shortcut && <CommandShortcut>{acao.shortcut}</CommandShortcut>}
    </CommandItem>
  );

  return (
    <>
      <Button
        variant="outline"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => mudarAberta(true)}
        className={cn(
          'w-full max-w-xs justify-start border-borda-campo font-normal text-conteudo-sec not-disabled:hover:bg-marca-suave not-disabled:hover:text-conteudo',
          className
        )}
      >
        <Icon icon={Search} size="sm" />
        <span className="truncate">{label}</span>
        {/* Escondido no toque, onde não há teclado; o atalho já está no aria-keyshortcuts */}
        <span aria-hidden="true" className="ml-auto pointer-coarse:hidden">
          <KbdGroup keys={[ehMac ? '⌘' : 'Ctrl', 'K']} />
        </span>
      </Button>

      <CommandDialog open={aberta} onOpenChange={mudarAberta} title={label}>
        <CommandInput placeholder={placeholder} value={busca} onValueChange={setBusca} />
        <CommandList>
          <CommandEmpty>Nada encontrado para “{busca}”. Tente outra palavra.</CommandEmpty>
          {usadas.length > 0 && (
            <CommandGroup heading="Usados há pouco">
              {usadas.map((a) => item(a, 'recente-'))}
            </CommandGroup>
          )}
          {groups.map((g) => (
            <CommandGroup key={g.heading} heading={g.heading}>
              {g.actions.map((a) => item(a))}
            </CommandGroup>
          ))}
        </CommandList>
        <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-contorno-suave px-4 py-2 text-legenda text-conteudo-sec dark:border-contorno pointer-coarse:hidden">
          <span className="inline-flex items-center gap-1">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> mover
          </span>
          <span className="inline-flex items-center gap-1">
            <Kbd>↵</Kbd> escolher
          </span>
          <span className="inline-flex items-center gap-1">
            <Kbd>Esc</Kbd> fechar
          </span>
        </div>
      </CommandDialog>
    </>
  );
}
