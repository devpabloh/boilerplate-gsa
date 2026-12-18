import { useEffect, useRef, useState } from 'react';
import { PauseButton } from '@/components/PauseButton';
import { useMovimento } from '@/hooks/useMovimento';
import { cn } from '@/utils/cn';

// Faixa de logos que passa sem fim. Para com o mouse em cima, com o foco do teclado e no
// botão de pausa. Com "reduzir movimento" ligado, vira uma lista parada com todos os logos.
// Serve para parceiros e órgãos; conteúdo que a pessoa precisa ler fica melhor parado.

export type Logo = {
  nome: string;
  /** Uma <img alt=""> ou um SVG. O nome já é lido pelo leitor de tela. Sem ele, mostra o nome. */
  imagem?: React.ReactNode;
  href?: string;
};

type LogoCarouselProps = Omit<React.ComponentProps<'section'>, 'children'> & {
  /** O que a faixa mostra, como "Órgãos parceiros". Vira o nome da região. */
  label: string;
  logos: Logo[];
  /** Segundos para dar uma volta completa. Maior é mais devagar. */
  duration?: number;
  reverse?: boolean;
};

const caixa = 'flex h-12 items-center gap-2 px-2 text-subtitulo font-bold text-conteudo-sec';

function LogoItem({ logo }: { logo: Logo }) {
  const dentro = logo.imagem ? (
    <>
      {logo.imagem}
      <span className="sr-only">{logo.nome}</span>
    </>
  ) : (
    logo.nome
  );

  return (
    <li className="shrink-0 whitespace-nowrap">
      {logo.href ? (
        <a
          href={logo.href}
          className={cn(
            caixa,
            'rounded-campo transition-colors hover:text-link focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foco'
          )}
        >
          {dentro}
        </a>
      ) : (
        <span className={caixa}>{dentro}</span>
      )}
    </li>
  );
}

export function LogoCarousel({
  label,
  logos,
  duration = 30,
  reverse = false,
  className,
  ...props
}: LogoCarouselProps) {
  const { reduzir, pausado, alternar } = useMovimento();
  const faixaRef = useRef<HTMLDivElement>(null);
  const [focado, setFocado] = useState<HTMLElement | null>(null);

  // Com o foco num link, a faixa volta à posição inicial e rola até ele. Só pausar não
  // bastaria: o link poderia estar fora da tela, à esquerda, onde a rolagem não alcança.
  useEffect(() => {
    const faixa = faixaRef.current;
    if (!faixa) return;
    if (focado) {
      focado.scrollIntoView({ block: 'nearest', inline: 'center' });
    } else {
      faixa.scrollLeft = 0;
    }
  }, [focado]);

  if (reduzir) {
    return (
      <section aria-label={label} className={className} {...props}>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((logo) => (
            <LogoItem key={logo.nome} logo={logo} />
          ))}
        </ul>
      </section>
    );
  }

  const lista = cn(
    'flex min-w-full shrink-0 items-center justify-around gap-10 pr-10',
    !focado && 'animate-faixa group-hover:[animation-play-state:paused]'
  );
  const estilo = {
    animationDuration: `${duration}s`,
    animationDirection: reverse ? 'reverse' : undefined,
    animationPlayState: pausado ? 'paused' : undefined
  } as const;

  return (
    <section aria-label={label} className={cn('flex items-center gap-3', className)} {...props}>
      <div
        ref={faixaRef}
        dir="ltr"
        onFocus={(e) => e.target.matches(':focus-visible') && setFocado(e.target)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocado(null)}
        className="group relative flex min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <ul className={lista} style={estilo}>
          {logos.map((logo) => (
            <LogoItem key={logo.nome} logo={logo} />
          ))}
        </ul>
        {/* Cópia que emenda o fim no começo: fora do teclado e do leitor de tela */}
        <ul className={lista} style={estilo} aria-hidden="true" inert>
          {logos.map((logo) => (
            <LogoItem key={logo.nome} logo={logo} />
          ))}
        </ul>
      </div>
      <PauseButton paused={pausado} onToggle={alternar} subject="a faixa de logos" />
    </section>
  );
}
