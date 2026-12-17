import { useId, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Skeleton } from '@/components/Skeleton';
import { cn } from '@/utils/cn';

type Valor = string | number | Date | null | undefined;
type Direcao = 'asc' | 'desc';

export type Column<T> = {
  id: string;
  header: string;
  /** Valor da coluna: usado na ordenação e, sem `cell`, exibido já formatado em pt-BR. */
  accessor?: (row: T) => Valor;
  /** Conteúdo personalizado da célula, como um Badge ou botões de ação. */
  cell?: (row: T) => React.ReactNode;
  /** Números à direita, para comparar casas decimais; texto à esquerda. */
  align?: 'left' | 'center' | 'right';
  /** Exige `accessor`, que é de onde sai o valor comparado. */
  sortable?: boolean;
  className?: string;
};

type DataTableProps<T> = {
  /** Nome da tabela para o leitor de tela. Obrigatório, mesmo quando escondido. */
  caption: string;
  /** Esconde o caption da tela quando já há um título visível logo acima. */
  hideCaption?: boolean;
  columns: Column<T>[];
  data: T[];
  /** Identificador estável de cada linha, como o id do registro. Nunca o índice. */
  getRowKey: (row: T) => string | number;
  loading?: boolean;
  /** Quantas linhas de esqueleto mostrar enquanto carrega. */
  loadingRows?: number;
  /** O que mostrar quando não há dados. Diga por quê e, se houver, o que fazer. */
  emptyState?: React.ReactNode;
  striped?: boolean;
  initialSort?: { columnId: string; direction: Direcao };
  className?: string;
};

const alinhamento = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right tabular-nums'
} as const;

const justificar = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end'
} as const;

function vazio(valor: Valor): valor is null | undefined | '' {
  return valor === null || valor === undefined || valor === '';
}

function formatar(valor: Valor): React.ReactNode {
  if (vazio(valor)) return '—';
  if (valor instanceof Date) return valor.toLocaleDateString('pt-BR');
  if (typeof valor === 'number') return valor.toLocaleString('pt-BR');
  return valor;
}

const textos = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

function comparar(a: Valor, b: Valor): number {
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return textos.compare(String(a), String(b));
}

export function DataTable<T>({
  caption,
  hideCaption = false,
  columns,
  data,
  getRowKey,
  loading = false,
  loadingRows = 5,
  emptyState = 'Nenhum registro encontrado.',
  striped = false,
  initialSort,
  className
}: DataTableProps<T>) {
  const captionId = useId();
  const [ordem, setOrdem] = useState(initialSort);

  const linhas = useMemo(() => {
    const coluna = columns.find((c) => c.id === ordem?.columnId);
    if (!ordem || !coluna?.accessor) return data;

    const accessor = coluna.accessor;
    const sinal = ordem.direction === 'asc' ? 1 : -1;

    // toSorted não altera o array original, que pertence a quem chamou
    return data.toSorted((x, y) => {
      const a = accessor(x);
      const b = accessor(y);
      // Vazios sempre no fim, em qualquer direção
      if (vazio(a) || vazio(b)) return vazio(a) === vazio(b) ? 0 : vazio(a) ? 1 : -1;
      return comparar(a, b) * sinal;
    });
  }, [data, columns, ordem]);

  function alternarOrdem(columnId: string) {
    setOrdem((atual) =>
      atual?.columnId === columnId && atual.direction === 'asc'
        ? { columnId, direction: 'desc' }
        : { columnId, direction: 'asc' }
    );
  }

  return (
    // Com rolagem horizontal, a região precisa receber foco para rolar pelo teclado
    <div
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
      className={cn(
        'w-full overflow-x-auto rounded-campo border border-contorno-suave',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        className
      )}
    >
      <table aria-busy={loading || undefined} className="w-full border-collapse text-apoio">
        <caption
          id={captionId}
          className={cn(
            'px-4 pt-4 text-left text-corpo font-bold text-conteudo',
            hideCaption && 'sr-only'
          )}
        >
          {caption}
        </caption>

        <thead>
          <tr className="border-b-2 border-contorno">
            {columns.map((coluna) => {
              const align = coluna.align ?? 'left';
              const ativa = ordem?.columnId === coluna.id;
              const ordenavel = coluna.sortable && coluna.accessor;
              const iconeOrdem = !ativa
                ? ArrowUpDown
                : ordem.direction === 'asc'
                  ? ArrowUp
                  : ArrowDown;

              return (
                <th
                  key={coluna.id}
                  scope="col"
                  aria-sort={
                    ativa ? (ordem.direction === 'asc' ? 'ascending' : 'descending') : undefined
                  }
                  className={cn(
                    'p-4 font-semibold whitespace-nowrap text-link',
                    alinhamento[align],
                    ativa && 'bg-marca-suave',
                    ordenavel && 'p-0'
                  )}
                >
                  {ordenavel ? (
                    <button
                      type="button"
                      onClick={() => alternarOrdem(coluna.id)}
                      className={cn(
                        'flex w-full cursor-pointer items-center gap-2 p-4 font-semibold',
                        'enabled:hover:bg-marca-suave',
                        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foco',
                        justificar[align]
                      )}
                    >
                      {coluna.header}
                      <Icon icon={iconeOrdem} size="sm" />
                    </button>
                  ) : (
                    coluna.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {loading &&
            Array.from({ length: loadingRows }, (_, i) => (
              <tr key={`carregando-${i}`} className="border-b border-contorno">
                {columns.map((coluna) => (
                  <td key={coluna.id} className="px-4 py-3.5">
                    <Skeleton className="h-4 w-full max-w-40" />
                  </td>
                ))}
              </tr>
            ))}

          {!loading && linhas.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-conteudo-sec">
                {emptyState}
              </td>
            </tr>
          )}

          {!loading &&
            linhas.map((row) => (
              <tr
                key={getRowKey(row)}
                className={cn(
                  'border-b border-contorno last:border-b-0',
                  striped && 'even:bg-superficie-alt'
                )}
              >
                {columns.map((coluna) => (
                  <td
                    key={coluna.id}
                    className={cn(
                      'px-4 py-3.5 text-conteudo',
                      alinhamento[coluna.align ?? 'left'],
                      coluna.className
                    )}
                  >
                    {coluna.cell ? coluna.cell(row) : formatar(coluna.accessor?.(row))}
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
