import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';
import { paginas } from '@/utils/paginas';

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Quantas páginas mostrar de cada lado da atual. */
  siblings?: number;
  className?: string;
};

const base =
  'inline-flex h-10 min-w-10 cursor-pointer items-center justify-center gap-1 rounded-campo px-3 text-apoio font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-not-allowed disabled:opacity-50';

export function Pagination({
  page,
  totalPages,
  onPageChange,
  siblings = 1,
  className
}: PaginationProps) {
  if (totalPages <= 1) return null;
  const itens = paginas(page, totalPages, siblings);

  return (
    <nav aria-label="Paginação" className={className}>
      <ul className="flex items-center gap-1">
        <li>
          <button
            type="button"
            className={cn(base, 'text-link enabled:hover:bg-marca-suave')}
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
          >
            <Icon icon={ChevronLeft} size="sm" />
            Anterior
          </button>
        </li>

        {itens.map((item, i) =>
          item === '…' ? (
            <li
              key={`salto-${i}`}
              aria-hidden="true"
              className="px-1 text-conteudo-sec max-sm:hidden"
            >
              …
            </li>
          ) : (
            <li key={item} className="max-sm:hidden">
              <button
                type="button"
                aria-label={`Página ${item}`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => onPageChange(item)}
                className={cn(
                  base,
                  'tabular-nums',
                  item === page
                    ? 'bg-marca text-sobre-marca'
                    : 'text-link enabled:hover:bg-marca-suave'
                )}
              >
                {item}
              </button>
            </li>
          )
        )}

        {/* No celular os números somem; fica o resumo */}
        <li className="px-2 text-apoio text-conteudo sm:hidden">
          Página {page} de {totalPages}
        </li>

        <li>
          <button
            type="button"
            className={cn(base, 'text-link enabled:hover:bg-marca-suave')}
            disabled={page === totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            Próxima
            <Icon icon={ChevronRight} size="sm" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
