import { SearchX } from 'lucide-react';
import { ButtonLink } from '@/components/ButtonLink';
import { Container } from '@/components/Container';
import { Empty, EmptyContent, EmptyDescription, EmptyMedia } from '@/components/Empty';
import { Text } from '@/components/Text';
import { useTitulo } from '@/hooks/useTitulo';

export function NaoEncontrada() {
  useTitulo('Página não encontrada');

  return (
    <Container size="sm" className="py-16">
      <Empty>
        <EmptyMedia icon={SearchX} />
        <Text variant="secao" as="h1">
          Página não encontrada
        </Text>
        <EmptyDescription>
          O endereço pode ter mudado ou estar com algum erro de digitação.
        </EmptyDescription>
        <EmptyContent>
          <ButtonLink to="/">Ir para o início</ButtonLink>
        </EmptyContent>
      </Empty>
    </Container>
  );
}
