import { useState } from 'react';
import { Switch } from '@/components/Switch';
import { Text } from '@/components/Text';

export function SwitchDemo() {
  const [avisos, setAvisos] = useState(true);

  return (
    <div className="max-w-md space-y-6">
      <Switch
        label="Receber avisos por e-mail"
        description="Enviamos um resumo diário dos pedidos pendentes."
        checked={avisos}
        onCheckedChange={setAvisos}
      />
      <Text variant="apoio" role="status">
        Avisos por e-mail {avisos ? 'ligados' : 'desligados'}.
      </Text>
      <Switch label="Modo de manutenção" defaultChecked={false} />
      <Switch label="Sincronização automática" defaultChecked disabled />
    </div>
  );
}
