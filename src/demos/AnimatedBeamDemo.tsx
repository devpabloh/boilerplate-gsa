import { useRef } from 'react';
import { Database, FileText, Server, User, type LucideIcon } from 'lucide-react';
import { AnimatedBeam } from '@/components/AnimatedBeam';
import { Icon } from '@/components/Icons';
import { PauseButton } from '@/components/PauseButton';
import { Text } from '@/components/Text';
import { useMovimento } from '@/hooks/useMovimento';

function Ponto({
  ref,
  icone,
  nome
}: {
  ref: React.Ref<HTMLDivElement>;
  icone: LucideIcon;
  nome: string;
}) {
  return (
    <div
      ref={ref}
      className="flex w-24 flex-col items-center gap-1 rounded-campo border border-borda-campo bg-superficie p-3 text-center sm:w-28"
    >
      <Icon icon={icone} className="text-link" />
      <span className="text-legenda font-medium">{nome}</span>
    </div>
  );
}

export function AnimatedBeamDemo() {
  const { reduzir, pausado, alternar } = useMovimento();
  const caixa = useRef<HTMLDivElement>(null);
  const pessoa = useRef<HTMLDivElement>(null);
  const sistema = useRef<HTMLDivElement>(null);
  const banco = useRef<HTMLDivElement>(null);
  const relatorio = useRef<HTMLDivElement>(null);

  return (
    <div className="max-w-2xl space-y-3">
      <div
        ref={caixa}
        className="relative isolate flex flex-col items-center justify-between gap-12 rounded-cartao border border-contorno p-6 sm:flex-row"
      >
        <Ponto ref={pessoa} icone={User} nome="Pessoa" />
        <Ponto ref={sistema} icone={Server} nome="Sistema" />
        <div className="flex gap-6 sm:flex-col sm:gap-10">
          <Ponto ref={banco} icone={Database} nome="Banco" />
          <Ponto ref={relatorio} icone={FileText} nome="Relatório" />
        </div>
        <AnimatedBeam containerRef={caixa} fromRef={pessoa} toRef={sistema} paused={pausado} />
        <AnimatedBeam
          containerRef={caixa}
          fromRef={sistema}
          toRef={banco}
          curvature={20}
          delay={1}
          paused={pausado}
        />
        <AnimatedBeam
          containerRef={caixa}
          fromRef={sistema}
          toRef={relatorio}
          curvature={-20}
          delay={1.5}
          paused={pausado}
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <Text variant="apoio">
          O pedido da pessoa chega ao sistema, que grava no banco e gera o relatório.
        </Text>
        {!reduzir && <PauseButton paused={pausado} onToggle={alternar} />}
      </div>
    </div>
  );
}
