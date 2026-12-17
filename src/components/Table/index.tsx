import { useId } from 'react';
import { cn } from '@/utils/cn';

// Peças de tabela com o visual da SETD. Use direto para tabelas montadas à mão
// (poucas linhas, conteúdo fixo). Para listas com ordenação e estados, use o DataTable.

type Alinhamento = 'left' | 'center' | 'right';

const alinhamento: Record<Alinhamento, string> = {
  left: 'text-left',
  center: 'text-center',
  // Números à direita e com algarismos de mesma largura, para comparar casas decimais
  right: 'text-right tabular-nums'
};

type TableProps = React.ComponentProps<'table'> & {
  /** Nome da tabela para o leitor de tela. Obrigatório, mesmo quando escondido. */
  caption: string;
  /** Esconde o caption da tela quando já há um título visível logo acima. */
  hideCaption?: boolean;
  striped?: boolean;
  /** Classes da caixa externa, que faz a rolagem horizontal. */
  wrapperClassName?: string;
};

export function Table({
  caption,
  hideCaption = false,
  striped = false,
  className,
  wrapperClassName,
  children,
  ...props
}: TableProps) {
  const captionId = useId();

  return (
    // Com rolagem horizontal, a região precisa receber foco para rolar pelo teclado
    <div
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
      className={cn(
        'w-full overflow-x-auto rounded-campo border border-contorno-suave',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        wrapperClassName
      )}
    >
      <table
        className={cn(
          'w-full border-collapse text-apoio text-conteudo',
          striped && '[&>tbody>tr:nth-child(even)]:bg-superficie-alt',
          className
        )}
        {...props}
      >
        <caption
          id={captionId}
          className={cn(
            'px-4 pt-4 text-left text-corpo font-bold text-conteudo',
            hideCaption && 'sr-only'
          )}
        >
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  // Linha de 2px abaixo do cabeçalho, como na SETD
  return <thead className={cn('[&>tr]:border-b-2', className)} {...props} />;
}

export function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return <tbody className={cn('[&>tr:last-child]:border-b-0', className)} {...props} />;
}

export function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  // Para totais: separado do corpo por uma linha de 2px
  return <tfoot className={cn('border-t-2 border-contorno font-semibold', className)} {...props} />;
}

export function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return <tr className={cn('border-b border-contorno', className)} {...props} />;
}

type TableHeadProps = React.ComponentProps<'th'> & { align?: Alinhamento };

/**
 * Célula de cabeçalho. `scope="col"` (padrão) no cabeçalho das colunas; `scope="row"` na
 * primeira célula de uma linha que a identifica. O leitor de tela usa isso para dizer a que
 * coluna e linha cada valor pertence.
 */
export function TableHead({ align = 'left', scope = 'col', className, ...props }: TableHeadProps) {
  return (
    <th
      scope={scope}
      className={cn(
        'font-semibold whitespace-nowrap',
        // Cabeçalho de coluna em azul, como na SETD. O de linha fica no corpo, então usa
        // a cor e o espaçamento das células
        scope === 'col' ? 'p-4 text-link' : 'px-4 py-3.5 text-conteudo',
        alinhamento[align],
        className
      )}
      {...props}
    />
  );
}

type TableCellProps = React.ComponentProps<'td'> & { align?: Alinhamento };

export function TableCell({ align = 'left', className, ...props }: TableCellProps) {
  return <td className={cn('px-4 py-3.5', alinhamento[align], className)} {...props} />;
}
