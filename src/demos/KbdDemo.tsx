import { Kbd, KbdGroup } from '@/components/Kbd';
import { Text } from '@/components/Text';

export function KbdDemo() {
  return (
    <div className="space-y-3">
      <Text>
        Abra a busca com <KbdGroup keys={['Ctrl', 'K']} /> (no Mac, <KbdGroup keys={['⌘', 'K']} />
        ).
      </Text>
      <Text>
        Navegue com <Kbd>↑</Kbd> <Kbd>↓</Kbd>, escolha com <Kbd>↵</Kbd> e feche com <Kbd>Esc</Kbd>.
      </Text>
    </div>
  );
}
