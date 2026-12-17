import { Bubble } from '@/components/Bubble';

export function BubbleDemo() {
  return (
    <div className="flex max-w-xl flex-col gap-2">
      <Bubble>Olá! O pedido da máquina srv-app-02 foi aprovado?</Bubble>
      <Bubble variant="sent" className="self-end">
        Foi sim. Ela fica pronta até sexta-feira.
      </Bubble>
    </div>
  );
}
