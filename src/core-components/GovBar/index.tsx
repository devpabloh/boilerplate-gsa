import { AArrowDown, AArrowUp, ALargeSmall, Moon, type LucideIcon } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { useTamanhoFonte, useTema } from '@/hooks/usePreferencias';
import { cn } from '@/utils/cn';

type BotaoProps = React.ComponentProps<'button'> & { icon: LucideIcon; 'aria-label': string };

function Botao({ icon, className, ...props }: BotaoProps) {
  return (
    <button
      type="button"
      title={props['aria-label']}
      className={cn(
        // 28px: o botão da barra oficial tem 20px, abaixo do mínimo de 24px da WCAG 2.5.8
        'inline-flex size-7 cursor-pointer items-center justify-center rounded-[4px] transition-colors hover:bg-white/15',
        'focus-visible:outline-2 focus-visible:outline-sobre-marca',
        // aria-disabled, e não disabled: o foco não se perde ao chegar no limite
        'aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-pressed:bg-white/25',
        className
      )}
      {...props}
    >
      <Icon icon={icon} size="sm" />
    </button>
  );
}

/**
 * Barra do Governo de Pernambuco, equivalente à GovBar da SETD: link para o portal,
 * tamanho da fonte e tema. O botão de cookies ficou de fora: só faz sentido quando o
 * sistema tem preferências de cookies para abrir.
 */
export function GovBar() {
  const { escuro, alternarTema } = useTema();
  const { porcentagem, diminuir, aumentar, restaurar } = useTamanhoFonte();

  return (
    <section
      aria-label="Governo de Pernambuco e acessibilidade"
      className="bg-institucional text-sobre-marca"
    >
      <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-between gap-4 px-4 py-1 lg:px-8">
        <a
          href="https://www.pe.gov.br/"
          className="flex min-h-6 items-center gap-1.5 rounded-[4px] text-legenda font-bold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sobre-marca"
        >
          {/* Estrela da GovBar oficial (@uigovpe/components 1.1.40) */}
          <svg aria-hidden="true" width="17" height="18" viewBox="0 0 17 18" className="shrink-0">
            <path
              fill="#FFCE00"
              d="M8.5 0.5L9.96078 4.02503L13.0954 1.84935L12.4186 5.60455L16.2319 5.46897L13.6322 8.2621L16.9135 10.2097L13.2164 11.1539L14.9239 14.5663L11.3032 13.3619L10.8947 17.1557L8.5 14.185L6.10527 17.1557L5.69678 13.3619L2.07613 14.5663L3.78356 11.1539L0.0865173 10.2097L3.36778 8.2621L0.768128 5.46897L4.58144 5.60455L3.90455 1.84935L7.03922 4.02503L8.5 0.5Z"
            />
          </svg>
          Governo de Pernambuco
        </a>

        <div className="flex items-center gap-1">
          <div role="group" aria-label="Tamanho da fonte" className="flex items-center gap-1">
            <Botao
              icon={AArrowDown}
              aria-label="Diminuir fonte"
              aria-disabled={!diminuir}
              onClick={diminuir}
            />
            <Botao icon={ALargeSmall} aria-label="Fonte no tamanho padrão" onClick={restaurar} />
            <Botao
              icon={AArrowUp}
              aria-label="Aumentar fonte"
              aria-disabled={!aumentar}
              onClick={aumentar}
            />
            <span role="status" className="sr-only">
              {porcentagem !== 100 && `Fonte em ${porcentagem}%`}
            </span>
          </div>
          <Botao
            icon={Moon}
            aria-label="Tema escuro"
            aria-pressed={escuro}
            onClick={alternarTema}
            className="ml-2"
          />
        </div>
      </div>
    </section>
  );
}
