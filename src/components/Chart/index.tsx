import { useId, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps
} from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/Table';
import { ToggleGroup, ToggleGroupItem } from '@/components/ToggleGroup';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/utils/cn';

// Regras (skill dataviz): um eixo só; cor segue a série, na ordem fixa --grafico-1..3;
// no máximo 3 séries (mais que isso, agrupe em "Outros" ou faça gráficos separados);
// texto sempre nas cores de texto, nunca na cor da série; e toda visualização tem
// uma tabela equivalente, a versão acessível dos mesmos números.

const CORES = ['var(--grafico-1)', 'var(--grafico-2)', 'var(--grafico-3)'];
const TEXTO = 'var(--color-conteudo)';
const TEXTO_SEC = 'var(--color-conteudo-sec)';
const GRADE = 'var(--color-contorno-suave)';

type Serie<T> = { key: keyof T & string; label: string };

type ChartProps<T extends Record<string, string | number>> = {
  /** Pergunta que o gráfico responde: "Pedidos de máquina por mês". */
  title: string;
  /** Unidade, período e fonte: "Jan–jun de 2026 · fonte: Nuvem PE". */
  description?: string;
  data: T[];
  /** Campo das categorias (eixo X), como o mês. */
  xKey: keyof T & string;
  /** Nome das categorias no cabeçalho da tabela, como "Mês". */
  xLabel: string;
  /** Até 3 séries. A ordem define a cor e não muda se uma série sair. */
  series: Serie<T>[];
  /** `bar` compara quantidades; `line` mostra evolução no tempo. */
  type?: 'bar' | 'line';
  /** Formata os valores na dica e na tabela (ex.: "420 vCPU"). O eixo mostra só o número: a unidade vai na descrição. */
  formatValue?: (v: number) => string;
  height?: number;
  className?: string;
};

const numero = (v: number) => v.toLocaleString('pt-BR');

function Dica({
  active,
  payload,
  label,
  formatar
}: TooltipContentProps<number, string> & { formatar: (v: number) => string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-campo border border-contorno-suave bg-superficie px-3 py-2 text-apoio shadow-media dark:border-contorno">
      <p className="mb-1 font-semibold text-conteudo">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey as string} className="flex items-center gap-2 text-conteudo-sec">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full"
            style={{ background: p.color }}
          />
          {p.name}
          <span className="ml-auto pl-4 font-medium text-conteudo tabular-nums">
            {formatar(Number(p.value))}
          </span>
        </p>
      ))}
    </div>
  );
}

export function Chart<T extends Record<string, string | number>>({
  title,
  description,
  data,
  xKey,
  xLabel,
  series,
  type = 'bar',
  formatValue = numero,
  height = 280,
  className
}: ChartProps<T>) {
  const [vista, setVista] = useState('grafico');
  const animar = !useMediaQuery('(prefers-reduced-motion: reduce)');
  const tituloId = useId();
  if (import.meta.env.DEV && series.length > CORES.length) {
    console.warn(
      `Chart "${title}": ${series.length} séries; o máximo é ${CORES.length}. As demais não aparecem.`
    );
  }
  const visiveis = series.slice(0, CORES.length);
  const ultimo = data.length - 1;

  const eixos = (
    <>
      <CartesianGrid vertical={false} stroke={GRADE} />
      <XAxis
        dataKey={xKey as string}
        padding={type === 'line' ? { left: 12, right: 0 } : undefined}
        tickLine={false}
        axisLine={{ stroke: GRADE }}
        tick={{ fill: TEXTO_SEC, fontSize: 13 }}
      />
      <YAxis
        tickLine={false}
        axisLine={false}
        width="auto"
        tickFormatter={(v: number) => numero(v)}
        tick={{ fill: TEXTO_SEC, fontSize: 13 }}
      />
      <Tooltip
        cursor={
          type === 'bar' ? { fill: GRADE, opacity: 0.5 } : { stroke: TEXTO_SEC, strokeWidth: 1 }
        }
        content={(p) => (
          <Dica {...(p as TooltipContentProps<number, string>)} formatar={formatValue} />
        )}
        isAnimationActive={false}
      />
    </>
  );

  return (
    <section
      aria-labelledby={tituloId}
      className={cn('flex flex-col gap-4 rounded-cartao border border-contorno p-5', className)}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h3 id={tituloId} className="text-corpo font-semibold text-conteudo">
            {title}
          </h3>
          {description && <p className="text-apoio text-conteudo-sec">{description}</p>}
        </div>
        <ToggleGroup
          type="single"
          aria-label={`Ver ${title} como`}
          value={vista}
          onValueChange={(v) => v && setVista(v)}
        >
          <ToggleGroupItem value="grafico" className="h-8 px-3">
            Gráfico
          </ToggleGroupItem>
          <ToggleGroupItem value="tabela" className="h-8 px-3">
            Tabela
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {visiveis.length > 1 && vista === 'grafico' && (
        <ul
          aria-hidden="true"
          className="flex flex-wrap gap-x-4 gap-y-1 text-apoio text-conteudo-sec"
        >
          {visiveis.map((s, i) => (
            <li key={s.key} className="flex items-center gap-2">
              <span
                className={cn(
                  'inline-block',
                  type === 'line' ? 'h-0.5 w-4' : 'size-2.5 rounded-[2px]'
                )}
                style={{ background: CORES[i] }}
              />
              {s.label}
            </li>
          ))}
        </ul>
      )}

      {vista === 'grafico' ? (
        // Setas do teclado percorrem os pontos (accessibilityLayer do Recharts); a tabela tem tudo em texto
        <div style={{ height }} className="text-legenda">
          <ResponsiveContainer width="100%" height="100%">
            {type === 'bar' ? (
              <BarChart data={data} barGap={2} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                {eixos}
                {visiveis.map((s, i) => (
                  <Bar
                    key={s.key}
                    dataKey={s.key as string}
                    name={s.label}
                    fill={CORES[i]}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                    isAnimationActive={animar}
                  />
                ))}
              </BarChart>
            ) : (
              // Margem direita larga: o nome de cada linha fica escrito na ponta
              <LineChart data={data} margin={{ top: 8, right: 96, left: 0, bottom: 0 }}>
                {eixos}
                {visiveis.map((s, i) => (
                  <Line
                    key={s.key}
                    dataKey={s.key}
                    name={s.label}
                    stroke={CORES[i]}
                    strokeWidth={2}
                    isAnimationActive={animar}
                    dot={false}
                    activeDot={{ r: 5, strokeWidth: 2, stroke: 'var(--color-superficie)' }}
                    label={(p) =>
                      p.index === ultimo ? (
                        <text
                          key={s.key}
                          x={Number(p.x) + 8}
                          y={Number(p.y)}
                          dy={4}
                          fill={TEXTO}
                          fontSize={13}
                        >
                          {s.label}
                        </text>
                      ) : (
                        <g key={`${s.key}-${p.index}`} />
                      )
                    }
                  />
                ))}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      ) : (
        <Table caption={title} hideCaption>
          <TableHeader>
            <TableRow>
              <TableHead>{xLabel}</TableHead>
              {visiveis.map((s) => (
                <TableHead key={s.key} align="right">
                  {s.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((linha, i) => (
              <TableRow key={i}>
                <TableHead scope="row" className="font-normal">
                  {linha[xKey]}
                </TableHead>
                {visiveis.map((s) => (
                  <TableCell key={s.key} align="right" className="tabular-nums">
                    {formatValue(Number(linha[s.key]))}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  );
}
