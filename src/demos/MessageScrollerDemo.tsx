import { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { ButtonIcon } from '@/components/ButtonIcon';
import { Message } from '@/components/Message';
import { MessageScroller } from '@/components/MessageScroller';

type Msg = { id: number; from: 'me' | 'them'; texto: string; time: Date };

const respostas = [
  'Certo, vou verificar.',
  'Pronto, ajustei aqui.',
  'Mais alguma coisa?',
  'Abri um chamado para a equipe de rede.'
];

const iniciais: Msg[] = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  from: i % 3 === 2 ? 'me' : 'them',
  texto: `Mensagem ${i + 1} do histórico da conversa.`,
  time: new Date(Date.now() - (8 - i) * 60_000)
}));

export function MessageScrollerDemo() {
  const [msgs, setMsgs] = useState(iniciais);
  const [texto, setTexto] = useState('');
  const proximoId = useRef(iniciais.length);

  function adicionar(from: Msg['from'], t: string) {
    // O id sai fora do setMsgs: no StrictMode o React roda a função de atualização duas vezes
    const id = proximoId.current++;
    setMsgs((m) => [...m, { id, from, texto: t, time: new Date() }]);
  }

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;
    adicionar('me', texto.trim());
    setTexto('');
    const resposta = respostas[proximoId.current % respostas.length];
    setTimeout(() => adicionar('them', resposta), 1500);
  }

  return (
    <div className="flex h-96 max-w-xl flex-col rounded-cartao border border-contorno">
      <MessageScroller label="Conversa com o suporte" className="flex-1">
        {msgs.map((m, i) => (
          <Message
            key={m.id}
            from={m.from}
            author={m.from === 'me' ? 'Ana Beatriz Lima' : 'Suporte GSA'}
            time={m.time}
            continued={msgs[i - 1]?.from === m.from}
          >
            {m.texto}
          </Message>
        ))}
      </MessageScroller>

      <form onSubmit={enviar} className="flex items-center gap-2 border-t border-contorno p-3">
        <label htmlFor="mensagem-suporte" className="sr-only">
          Mensagem
        </label>
        <input
          id="mensagem-suporte"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escreva uma mensagem"
          autoComplete="off"
          className="h-10 min-w-0 flex-1 rounded-campo border border-borda-campo bg-superficie px-3 text-corpo text-conteudo placeholder:text-placeholder focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        />
        <ButtonIcon type="submit" icon={Send} variant="primary" aria-label="Enviar mensagem" />
      </form>
    </div>
  );
}
