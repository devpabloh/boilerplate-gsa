import { useState } from 'react';
import { Field } from '@/components/Field';
import { InputOTP } from '@/components/InputOTP';
import { Text } from '@/components/Text';

export function InputOTPDemo() {
  const [codigo, setCodigo] = useState('');
  const [status, setStatus] = useState('');
  const erro = status === 'errado' ? 'Código incorreto. Confira o SMS ou peça outro.' : undefined;

  return (
    <div className="space-y-3">
      <Field
        label="Código de verificação"
        hint="Enviamos 6 números por SMS para (81) 9****-4321. Pode colar o código."
        error={erro}
        required
      >
        <InputOTP
          value={codigo}
          onChange={(v) => {
            setCodigo(v);
            setStatus('');
          }}
          onComplete={(v) => setStatus(v === '123456' ? 'certo' : 'errado')}
        />
      </Field>
      <Text variant="apoio" role="status">
        {status === 'certo' ? 'Código confirmado.' : 'Dica: o código de teste é 123456.'}
      </Text>
    </div>
  );
}
