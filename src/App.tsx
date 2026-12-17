import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/Card';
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

      <section className="space-y-4">
        <Text variant="secao">Cards</Text>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle as="h3">Sem elevação</CardTitle>
              <CardDescription>Só a borda separa o card do fundo.</CardDescription>
            </CardHeader>
            <CardContent>
              <Text>O padrão, para cards lado a lado em listas.</Text>
            </CardContent>
          </Card>

          <Card elevation="low">
            <CardHeader>
              <CardTitle as="h3">Elevação baixa</CardTitle>
              <CardDescription>Sombra suave.</CardDescription>
            </CardHeader>
            <CardContent>
              <Text>Com rodapé de ações.</Text>
            </CardContent>
            <CardFooter>
              <Button size="sm">Abrir projeto</Button>
              <Button size="sm" variant="outline">
                Editar projeto
              </Button>
            </CardFooter>
          </Card>

          <Card elevation="high">
            <CardHeader>
              <CardTitle as="h3">Elevação alta</CardTitle>
            </CardHeader>
            <CardContent>
              <Text>Para destacar um card sobre os outros.</Text>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Badges</Text>
        <div className="flex flex-wrap gap-3">
          <Badge>Em análise</Badge>
          <Badge variant="success">Aprovado</Badge>
          <Badge variant="warning">Pendente</Badge>
          <Badge variant="danger">Recusado</Badge>
          <Badge variant="neutral">Arquivado</Badge>
        </div>
        <div className="flex flex-wrap gap-3">
          <Badge size="lg" variant="success">
            Tamanho grande
          </Badge>
        </div>
      </section>
    </Container>
  );
}
