import { useState } from 'react';
import { Bell, FileText, Home, Server, User } from 'lucide-react';
import { Dock } from '@/components/Dock';
import { Text } from '@/components/Text';

const atalhos = [
  { label: 'Início', icon: Home },
  { label: 'Pedidos', icon: FileText },
  { label: 'Nuvem', icon: Server },
  { label: 'Avisos', icon: Bell },
  { label: 'Perfil', icon: User }
];

export function DockDemo() {
  const [atual, setAtual] = useState('Início');

  return (
    <div className="space-y-4 pt-6 text-center">
      <Dock
        label="Atalhos de exemplo"
        items={atalhos.map((a) => ({
          ...a,
          active: a.label === atual,
          onSelect: () => setAtual(a.label)
        }))}
      />
      <Text variant="apoio" role="status">
        Tela atual: {atual}
      </Text>
    </div>
  );
}
