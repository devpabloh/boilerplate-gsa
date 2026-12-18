import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Blocks, FilePlus, Home, Moon, Route, Sparkles } from 'lucide-react';
import { CommandPalette } from '@/components/CommandPalette';
import { Text } from '@/components/Text';
import { useTema } from '@/hooks/usePreferencias';

export function CommandPaletteDemo() {
  const ir = useNavigate();
  const { escuro, alternarTema } = useTema();
  const [aviso, setAviso] = useState('');

  return (
    <div className="space-y-3">
      <CommandPalette
        groups={[
          {
            heading: 'Ir para',
            actions: [
              { id: 'inicio', label: 'Início', icon: Home, onSelect: () => ir('/') },
              {
                id: 'componentes',
                label: 'Componentes',
                icon: Blocks,
                disabled: true, // já está nela
                onSelect: () => {}
              },
              { id: 'skills', label: 'Skills', icon: Sparkles, onSelect: () => ir('/skills') },
              {
                id: 'migracao',
                label: 'Migração',
                icon: Route,
                keywords: ['migrar', 'converter'],
                onSelect: () => ir('/migracao')
              }
            ]
          },
          {
            heading: 'Ações',
            actions: [
              {
                id: 'tema',
                label: escuro ? 'Usar tema claro' : 'Usar tema escuro',
                icon: Moon,
                keywords: ['dark', 'cor', 'noite'],
                onSelect: alternarTema
              },
              {
                id: 'pedido',
                label: 'Novo pedido',
                icon: FilePlus,
                keywords: ['criar', 'solicitar'],
                onSelect: () => setAviso('Aqui abriria o formulário de pedido.')
              }
            ]
          }
        ]}
      />
      <Text variant="apoio" role="status">
        {aviso}
      </Text>
    </div>
  );
}
