import { Badge } from '@/components/Badge';
import { Carousel, CarouselContent, CarouselControls } from '@/components/Carousel';
import { Text } from '@/components/Text';

const projetos = [
  {
    nome: 'Portal do Servidor',
    area: 'Gestão de pessoas',
    texto: 'Contracheque, férias e dados funcionais num lugar só.'
  },
  {
    nome: 'PE Digital',
    area: 'Atendimento',
    texto: 'Mais de 300 serviços do Estado pela internet.'
  },
  { nome: 'Saúde Agora', area: 'Saúde', texto: 'Marcação de consultas na rede estadual.' },
  {
    nome: 'Escola Conectada',
    area: 'Educação',
    texto: 'Internet nas 1.050 escolas da rede estadual.'
  },
  { nome: 'Nuvem PE', area: 'Infraestrutura', texto: 'Máquinas virtuais para os órgãos do Estado.' }
];

export function CarouselDemo() {
  return (
    <Carousel label="Projetos em destaque" className="max-w-4xl">
      <CarouselContent itemClassName="sm:basis-1/2 lg:basis-1/3">
        {projetos.map((p) => (
          <article
            key={p.nome}
            className="flex h-full flex-col gap-2 rounded-cartao border border-contorno bg-superficie p-5"
          >
            <Badge className="self-start">{p.area}</Badge>
            <Text as="h3" variant="subtitulo">
              {p.nome}
            </Text>
            <Text variant="apoio">{p.texto}</Text>
            <a href={`#${p.nome}`} className="mt-auto text-apoio text-link underline">
              Ver projeto<span className="sr-only"> {p.nome}</span>
            </a>
          </article>
        ))}
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}
