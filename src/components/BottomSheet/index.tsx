import { createContext, use, useRef, useState } from 'react';
import { Dialog as DialogRadix } from 'radix-ui';
import { X } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';

// Painel que sobe da borda de baixo, comum no celular. É um Dialog (foco preso, Esc fecha,
// resto da página inerte) e também fecha arrastando a alça para baixo.
// Arrastar nunca é o único jeito: há o botão Fechar e o toque fora (WCAG 2.5.7).

/** Fecha se arrastar mais que esta fração da altura... */
const LIMITE_DISTANCIA = 0.3;
/** ...ou se soltar rápido para baixo (px por ms). */
const LIMITE_VELOCIDADE = 0.5;

const FecharContexto = createContext<() => void>(() => {});

type BottomSheetProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
};

export function BottomSheet({
  open,
  defaultOpen = false,
  onOpenChange,
  children
}: BottomSheetProps) {
  const [interno, setInterno] = useState(defaultOpen);
  const aberto = open ?? interno;

  function mudar(valor: boolean) {
    if (open === undefined) setInterno(valor);
    onOpenChange?.(valor);
  }

  return (
    <FecharContexto value={() => mudar(false)}>
      <DialogRadix.Root open={aberto} onOpenChange={mudar}>
        {children}
      </DialogRadix.Root>
    </FecharContexto>
  );
}

export const BottomSheetTrigger = DialogRadix.Trigger;
export const BottomSheetClose = DialogRadix.Close;

export function BottomSheetContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogRadix.Content>) {
  const fechar = use(FecharContexto);
  const painel = useRef<HTMLDivElement>(null);
  const inicio = useRef<{ y: number; t: number } | null>(null);
  const [arraste, setArraste] = useState(0);
  // Estado (e não só o ref) porque muda a classe: sem transição enquanto o dedo arrasta
  const [arrastando, setArrastando] = useState(false);

  function aoPressionar(e: React.PointerEvent) {
    e.currentTarget.setPointerCapture(e.pointerId);
    inicio.current = { y: e.clientY, t: performance.now() };
    setArrastando(true);
  }

  function aoMover(e: React.PointerEvent) {
    if (!inicio.current) return;
    // Só para baixo; para cima não sai do lugar
    setArraste(Math.max(0, e.clientY - inicio.current.y));
  }

  function aoSoltar(e: React.PointerEvent) {
    if (!inicio.current) return;
    const distancia = Math.max(0, e.clientY - inicio.current.y);
    const velocidade = distancia / Math.max(1, performance.now() - inicio.current.t);
    const altura = painel.current?.offsetHeight ?? 1;
    inicio.current = null;
    setArrastando(false);
    if (distancia > altura * LIMITE_DISTANCIA || velocidade > LIMITE_VELOCIDADE) fechar();
    setArraste(0);
  }

  return (
    <DialogRadix.Portal>
      <DialogRadix.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-esmaecer motion-reduce:animate-none" />
      <DialogRadix.Content
        ref={painel}
        style={{ transform: arraste ? `translateY(${arraste}px)` : undefined }}
        className={cn(
          'fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85dvh] w-full max-w-xl flex-col',
          'rounded-t-cartao bg-superficie text-conteudo shadow-alta dark:border dark:border-b-0 dark:border-contorno',
          // Respeita a barra de gestos do iPhone
          'pb-[env(safe-area-inset-bottom)]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
          'data-[state=open]:animate-subir motion-reduce:animate-none',
          !arrastando && 'transition-transform duration-200 motion-reduce:transition-none',
          className
        )}
        {...props}
      >
        {/* Área de arraste: alça + cabeçalho. touch-none impede o navegador de rolar a página */}
        <div
          onPointerDown={aoPressionar}
          onPointerMove={aoMover}
          onPointerUp={aoSoltar}
          onPointerCancel={aoSoltar}
          className="flex cursor-grab touch-none justify-center pt-3 pb-1 active:cursor-grabbing"
        >
          <span aria-hidden="true" className="h-1.5 w-12 rounded-full bg-borda-campo" />
        </div>

        <DialogRadix.Close
          aria-label="Fechar"
          className="absolute top-3 right-3 inline-flex size-10 cursor-pointer items-center justify-center rounded-campo text-conteudo-sec hover:bg-superficie-alt hover:text-conteudo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          <Icon icon={X} />
        </DialogRadix.Close>

        <div className="scroll-area flex flex-col gap-4 overflow-y-auto px-6 pt-2 pb-6">
          {children}
        </div>
      </DialogRadix.Content>
    </DialogRadix.Portal>
  );
}

export function BottomSheetTitle({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogRadix.Title>) {
  return (
    <DialogRadix.Title asChild {...props}>
      <Text as="h2" variant="subtitulo" className={cn('pr-10', className)}>
        {children}
      </Text>
    </DialogRadix.Title>
  );
}

export function BottomSheetDescription({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogRadix.Description>) {
  return (
    <DialogRadix.Description asChild {...props}>
      <Text variant="apoio" className={className}>
        {children}
      </Text>
    </DialogRadix.Description>
  );
}
