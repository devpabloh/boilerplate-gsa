import { Chart } from '@/components/Chart';

const pedidos = [
  { mes: 'Jan', pedidos: 42 },
  { mes: 'Fev', pedidos: 38 },
  { mes: 'Mar', pedidos: 55 },
  { mes: 'Abr', pedidos: 61 },
  { mes: 'Mai', pedidos: 49 },
  { mes: 'Jun', pedidos: 72 }
];

const uso = [
  { mes: 'Jan', saude: 310, educacao: 220, fazenda: 140 },
  { mes: 'Fev', saude: 335, educacao: 260, fazenda: 150 },
  { mes: 'Mar', saude: 360, educacao: 300, fazenda: 148 },
  { mes: 'Abr', saude: 352, educacao: 330, fazenda: 170 },
  { mes: 'Mai', saude: 390, educacao: 345, fazenda: 182 },
  { mes: 'Jun', saude: 420, educacao: 365, fazenda: 190 }
];

export function ChartDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Chart
        title="Pedidos de máquina por mês"
        description="Jan–jun de 2026 · dados de exemplo"
        data={pedidos}
        xKey="mes"
        xLabel="Mês"
        series={[{ key: 'pedidos', label: 'Pedidos' }]}
      />
      <Chart
        type="line"
        title="Uso de CPU por secretaria"
        description="Média mensal em vCPU · jan–jun de 2026 · dados de exemplo"
        data={uso}
        xKey="mes"
        xLabel="Mês"
        series={[
          { key: 'saude', label: 'Saúde' },
          { key: 'educacao', label: 'Educação' },
          { key: 'fazenda', label: 'Fazenda' }
        ]}
        formatValue={(v) => `${v.toLocaleString('pt-BR')} vCPU`}
      />
    </div>
  );
}
