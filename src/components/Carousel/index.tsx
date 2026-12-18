import { Children, createContext, use, useEffect, useReducer, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ButtonIcon } from '@/components/ButtonIcon';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/utils/cn';

// Carrossel sem rotação automática: quem passa é a pessoa (botões, setas do teclado,
// arrastar ou os pontos). Conteúdo importante não deve ficar só nos slides de trás:
// a maioria nunca passa do primeiro.

type Contexto = {
  viewport: ReturnType<typeof useEmblaCarousel>[0];
  atual: number;
  total: number;
  /** "Slide 2 de 5" ou, com vários à vista, "Slides 2 a 4 de 5". Um texto por posição. */
  descrever: (posicao: number) => string;
  podeVoltar: boolean;
  podeAvancar: boolean;
  irPara: (i: number) => void;
  voltar: () => void;
  avancar: () => void;
};

const CarouselContexto = createContext<Contexto | null>(null);

function useCarousel() {
  const c = use(CarouselContexto);
  if (!c) throw new Error('Use as partes do Carousel dentro de <Carousel>.');
  return c;
}

type CarouselProps = React.ComponentProps<'section'> & {
  /** O que o carrossel mostra, como "Projetos em destaque". Vira o nome da região. */
  label: string;
  /** Volta ao primeiro depois do último. */
  loop?: boolean;
};

export function Carousel({ label, loop = false, className, children, ...props }: CarouselProps) {
  const reduzir = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [viewport, api] = useEmblaCarousel({ loop, align: 'start', duration: reduzir ? 1 : 25 });
  const [, atualizar] = useReducer((n: number) => n + 1, 0);
  // Só anuncia "slide X de Y" depois que a pessoa mexeu, não ao carregar a página
  const [mexeu, setMexeu] = useState(false);

  useEffect(() => {
    if (!api) return;
    api.on('select', atualizar).on('reInit', atualizar);
    return () => {
      api.off('select', atualizar).off('reInit', atualizar);
    };
  }, [api]);

  const atual = api?.selectedScrollSnap() ?? 0;
  const total = api?.scrollSnapList().length ?? 0;
  const descrever = (posicao: number) => {
    const n = api?.slideNodes().length ?? 0;
    const larguraSlide = api?.slideNodes()[0]?.clientWidth ?? 0;
    // Quantos cabem na tela (1 no celular, 3 no computador, conforme itemClassName)
    const porTela = larguraSlide
      ? Math.max(1, Math.round((api?.rootNode().clientWidth ?? 0) / larguraSlide))
      : 1;
    const primeiro = api?.internalEngine().slideRegistry[posicao]?.[0] ?? posicao;
    const ultimo = Math.min(n, primeiro + porTela) - 1;
    return primeiro === ultimo
      ? `Slide ${primeiro + 1} de ${n}`
      : `Slides ${primeiro + 1} a ${ultimo + 1} de ${n}`;
  };

  const mexer = (f: () => void) => () => {
    setMexeu(true);
    f();
  };

  const contexto: Contexto = {
    viewport,
    atual,
    total,
    descrever,
    podeVoltar: api?.canScrollPrev() ?? false,
    podeAvancar: api?.canScrollNext() ?? false,
    irPara: (i) => mexer(() => api?.scrollTo(i))(),
    voltar: mexer(() => api?.scrollPrev()),
    avancar: mexer(() => api?.scrollNext())
  };

  return (
    <CarouselContexto value={contexto}>
      <section
        aria-roledescription="carrossel"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
            return;
          if (e.key === 'ArrowLeft') contexto.voltar();
          if (e.key === 'ArrowRight') contexto.avancar();
        }}
        className={cn('relative flex flex-col gap-3', className)}
        {...props}
      >
        {children}
        <p role="status" className="sr-only">
          {mexeu && total > 0 ? descrever(atual) : ''}
        </p>
      </section>
    </CarouselContexto>
  );
}

type CarouselContentProps = React.ComponentProps<'div'> & {
  /** Largura de cada slide. Padrão: um por vez. Ex.: 'sm:basis-1/2 lg:basis-1/3'. */
  itemClassName?: string;
};

/** Cada filho vira um slide, nomeado "1 de 5", "2 de 5"... */
export function CarouselContent({
  itemClassName,
  className,
  children,
  ...props
}: CarouselContentProps) {
  const { viewport } = useCarousel();
  const slides = Children.toArray(children);

  return (
    <div ref={viewport} className="overflow-hidden rounded-cartao">
      <div className={cn('-ml-4 flex touch-pan-y', className)} {...props}>
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${slides.length}`}
            className={cn('min-w-0 shrink-0 grow-0 basis-full pl-4', itemClassName)}
          >
            {slide}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Botões anterior e próximo, mais os pontos. Ficam sempre visíveis (nada só no hover). */
export function CarouselControls({ className }: { className?: string }) {
  const { atual, total, descrever, podeVoltar, podeAvancar, irPara, voltar, avancar } =
    useCarousel();

  return (
    <div className={cn('flex items-center justify-between gap-4', className)}>
      <div className="flex flex-wrap gap-1">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir para: ${descrever(i).toLowerCase()}`}
            aria-current={i === atual ? 'true' : undefined}
            onClick={() => irPara(i)}
            // Área de toque de 24px; o ponto visível é menor
            className="group inline-flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-foco"
          >
            <span
              className={cn(
                'block h-2 rounded-full transition-all motion-reduce:transition-none',
                i === atual ? 'w-5 bg-link' : 'w-2 bg-borda-campo group-hover:bg-conteudo-sec'
              )}
            />
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <ButtonIcon
          icon={ChevronLeft}
          variant="outline"
          aria-label="Slide anterior"
          onClick={voltar}
          disabled={!podeVoltar}
        />
        <ButtonIcon
          icon={ChevronRight}
          variant="outline"
          aria-label="Próximo slide"
          onClick={avancar}
          disabled={!podeAvancar}
        />
      </div>
    </div>
  );
}
