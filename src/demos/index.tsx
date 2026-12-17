import { Text } from '@/components/Text';
import { ButtonGroupDemo } from './ButtonGroupDemo';
import { EmptyDemo } from './EmptyDemo';
import { AvatarDemo } from './AvatarDemo';
import { SwitchDemo } from './SwitchDemo';

// Um exemplo por componente. Para incluir um novo, crie o arquivo em src/demos/ e acrescente aqui.
const demos: { titulo: string; Exemplo: () => React.ReactNode }[] = [
  { titulo: 'Button Group', Exemplo: ButtonGroupDemo },
  { titulo: 'Empty', Exemplo: EmptyDemo },
  { titulo: 'Avatar', Exemplo: AvatarDemo },
  { titulo: 'Switch', Exemplo: SwitchDemo }
];

export function Demos() {
  return demos.map(({ titulo, Exemplo }) => (
    <section key={titulo} className="space-y-4">
      <Text variant="secao">{titulo}</Text>
      <Exemplo />
    </section>
  ));
}
