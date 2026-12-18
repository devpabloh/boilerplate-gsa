import { AuroraBackground } from '@/components/AuroraBackground';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';

export function AuroraBackgroundDemo() {
  return (
    <AuroraBackground className="rounded-cartao border border-contorno px-6 py-16 text-center">
      <div className="mx-auto max-w-prose space-y-4">
        <Text as="h3" variant="titulo">
          Serviços do Estado num lugar só
        </Text>
        <Text>Peça, acompanhe e receba tudo pela internet.</Text>
        <Button size="lg">Começar agora</Button>
      </div>
    </AuroraBackground>
  );
}
