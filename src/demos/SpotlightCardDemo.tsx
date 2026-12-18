import { CardContent, CardDescription, CardTitle } from '@/components/Card';
import { SpotlightCard } from '@/components/SpotlightCard';

const guias = [
  { nome: 'Pedir uma máquina', texto: 'Escolha o tamanho e o sistema. Leva cerca de 5 minutos.' },
  { nome: 'Acompanhar o pedido', texto: 'Veja em que etapa está e quem está cuidando.' },
  { nome: 'Pedir mais espaço', texto: 'Aumente o disco sem desligar o sistema.' }
];

export function SpotlightCardDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {guias.map((g) => (
        <SpotlightCard key={g.nome}>
          <CardContent className="space-y-1">
            <CardTitle as="h3">{g.nome}</CardTitle>
            <CardDescription>{g.texto}</CardDescription>
          </CardContent>
          <a
            href={`#${g.nome}`}
            className="self-start rounded-[4px] text-apoio text-link underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
          >
            Ler o guia<span className="sr-only">: {g.nome}</span>
          </a>
        </SpotlightCard>
      ))}
    </div>
  );
}
