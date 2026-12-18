import { GridBackground } from '@/components/GridBackground';
import { Text } from '@/components/Text';

const exemplos = [
  { variant: 'lines', nome: 'Linhas', texto: 'Para aberturas de página e telas de acesso.' },
  { variant: 'dots', nome: 'Pontos', texto: 'Mais discreto, para áreas de montagem e diagramas.' }
] as const;

export function GridBackgroundDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {exemplos.map((e) => (
        <GridBackground
          key={e.variant}
          variant={e.variant}
          className="rounded-cartao border border-contorno px-6 py-16 text-center"
        >
          <Text as="h3" variant="subtitulo">
            {e.nome}
          </Text>
          <Text variant="apoio">{e.texto}</Text>
        </GridBackground>
      ))}
    </div>
  );
}
