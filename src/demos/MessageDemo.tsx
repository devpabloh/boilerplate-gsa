import { useState } from 'react';
import { Message } from '@/components/Message';

const agora = Date.now();
const min = (m: number) => new Date(agora - m * 60_000);

export function MessageDemo() {
  const [status, setStatus] = useState<'error' | 'sending' | 'sent'>('error');

  function reenviar() {
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1200);
  }

  return (
    <div className="max-w-xl">
      <Message author="Carlos Eduardo dos Santos" from="them" time={min(12)}>
        Bom dia! A srv-app-02 já está liberada?
      </Message>
      <Message author="Carlos Eduardo dos Santos" from="them" time={min(11)} continued>
        Preciso dela para o deploy de hoje.
      </Message>
      <Message author="Ana Beatriz Lima" from="me" time={min(5)}>
        Bom dia! Está sim, liberei agora há pouco.
      </Message>
      <Message
        author="Ana Beatriz Lima"
        from="me"
        time={min(1)}
        status={status}
        onRetry={reenviar}
        continued
      >
        O acesso é pelo usuário do projeto.
      </Message>
    </div>
  );
}
