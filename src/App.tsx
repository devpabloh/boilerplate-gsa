import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Text } from '@/components/Text';

export function App() {
  return (
    <Container as="main" className="space-y-8 py-8">
      <Text variant="titulo">Boilerplate GSA</Text>

      <section className="space-y-2">
        <Text variant="secao">Tipografia</Text>
        <Text variant="subtitulo">Subtítulo</Text>
        <Text>Corpo: o texto padrão, sem passar variante.</Text>
        <Text variant="apoio">Apoio: informação secundária.</Text>
        <Text variant="legenda">Legenda: o menor tamanho permitido.</Text>
      </section>

      <section className="space-y-2">
        <Text variant="secao">Casos especiais</Text>
        <Text variant="secao" as="h3">
          Parece seção, mas é h3
        </Text>
        <Text className="text-erro">Corpo em vermelho, sem perder o tamanho</Text>
      </section>

      <section className="space-y-2">
        <Text variant="secao">Botões</Text>
        <div className="flex flex-wrap gap-4">
          <Button>Primário</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Perigo</Button>
          <Button disabled>Desabilitado</Button>
        </div>
      </section>

      <section className="space-y-2">
        <Text variant="secao">Container</Text>
        <Container size="sm" className="border border-dashed border-contorno py-4">
          <Text variant="apoio">size=&quot;sm&quot;: até 768px, para formulários.</Text>
        </Container>
      </section>
    </Container>
  );
}
