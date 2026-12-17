import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { cn } from '@/utils/cn';

export type BreadcrumbItem = {
  label: string;
  /** Sem `to`, o item é a página atual (o último). */
  to?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  /** Em telas pequenas, quantos itens do fim continuam visíveis; os do meio viram "…". */
  maxMobile?: number;
  className?: string;
};

const separador = <Icon icon={ChevronRight} size="sm" className="mx-1 text-conteudo-sec" />;

export function Breadcrumb({ items, maxMobile = 2, className }: BreadcrumbProps) {
  // O primeiro (início) sempre aparece; do meio, só os últimos `maxMobile - 1` no celular
  const escondidosNoCelular = Math.max(0, items.length - 1 - maxMobile);

  return (
    <nav aria-label="Trilha de navegação" className={className}>
      <ol className="flex flex-wrap items-center text-apoio">
        {items.map((item, i) => {
          const atual = i === items.length - 1;
          const escondido = i > 0 && i <= escondidosNoCelular;

          return (
            <li
              key={`${item.label}-${i}`}
              className={cn('inline-flex items-center', escondido && 'max-sm:hidden')}
            >
              {i > 0 && separador}
              {atual || !item.to ? (
                <span
                  aria-current={atual ? 'page' : undefined}
                  className="font-semibold text-conteudo"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="rounded-sm text-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                >
                  {item.label}
                </Link>
              )}
              {/* Reticências no lugar dos itens escondidos, só no celular */}
              {i === 0 && escondidosNoCelular > 0 && (
                <span className="inline-flex items-center sm:hidden" aria-hidden="true">
                  {separador}
                  <span className="text-conteudo-sec">…</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
