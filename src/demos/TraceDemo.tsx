import { Trace, TraceItem } from '@/components/Trace';

const dia = (d: number, h: number) => new Date(2026, 11, d, h, 0);

export function TraceDemo() {
  return (
    <div className="grid gap-10 sm:grid-cols-2">
      <Trace aria-label="Andamento do pedido 2026-0412">
        <TraceItem status="done" title="Pedido criado" time={dia(10, 9)}>
          Máquina virtual srv-app-02, 4 vCPU e 16 GB.
        </TraceItem>
        <TraceItem status="done" title="Aprovado pela gestão" time={dia(11, 14)} />
        <TraceItem status="current" title="Em criação pela infraestrutura">
          Prazo estimado: até 18/12.
        </TraceItem>
        <TraceItem status="pending" title="Entregue" />
      </Trace>

      <Trace aria-label="Implantação da versão 2.4">
        <TraceItem status="done" title="Testes" time={dia(16, 10)} />
        <TraceItem status="error" title="Implantação em homologação" time={dia(16, 11)}>
          Falha ao migrar o banco. A equipe já foi avisada.
        </TraceItem>
        <TraceItem status="pending" title="Implantação em produção" />
      </Trace>
    </div>
  );
}
