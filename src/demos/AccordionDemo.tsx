import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/Accordion';

const perguntas = [
  {
    p: 'Quem pode pedir uma máquina virtual?',
    r: 'Servidores com perfil de gestor de TI do órgão. Estagiários e terceirizados pedem pelo gestor.'
  },
  {
    p: 'Quanto tempo leva para a máquina ficar pronta?',
    r: 'Até 2 dias úteis depois da aprovação. Pedidos com justificativa podem levar mais.'
  },
  {
    p: 'Posso aumentar a memória depois?',
    r: 'Sim. Abra um novo pedido de alteração na aba Máquinas; a máquina reinicia uma vez.'
  }
];

export function AccordionDemo() {
  return (
    <div className="max-w-2xl">
      <h3 className="sr-only">Perguntas frequentes</h3>
      <Accordion type="single" collapsible defaultValue="0" headingLevel={4}>
        {perguntas.map((q, i) => (
          <AccordionItem key={q.p} value={String(i)}>
            <AccordionTrigger>{q.p}</AccordionTrigger>
            <AccordionContent>{q.r}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
