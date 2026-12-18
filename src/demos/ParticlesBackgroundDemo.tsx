import { ParticlesBackground } from '@/components/ParticlesBackground';
import { Text } from '@/components/Text';

export function ParticlesBackgroundDemo() {
  return (
    <ParticlesBackground className="rounded-cartao border border-contorno px-6 py-16 text-center">
      <Text as="h3" variant="subtitulo">
        Nuvem do Estado
      </Text>
      <Text>Os pontos param quando saem da tela, para não gastar bateria.</Text>
    </ParticlesBackground>
  );
}
