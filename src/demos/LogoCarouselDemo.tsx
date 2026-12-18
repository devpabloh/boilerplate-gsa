import { Building2, GraduationCap, HeartPulse, Landmark, Server, ShieldCheck } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { LogoCarousel } from '@/components/LogoCarousel';
import { Text } from '@/components/Text';

// Marcas de exemplo: troque por <img src="..." alt="" className="h-10" />
const areas = [
  { nome: 'Saúde', icone: HeartPulse },
  { nome: 'Educação', icone: GraduationCap },
  { nome: 'Fazenda', icone: Landmark },
  { nome: 'Tecnologia', icone: Server },
  { nome: 'Segurança', icone: ShieldCheck },
  { nome: 'Cidades', icone: Building2 }
].map(({ nome, icone }) => ({
  nome,
  href: `#${nome}`,
  imagem: (
    <>
      <Icon icon={icone} size="lg" />
      <span aria-hidden="true">{nome}</span>
    </>
  )
}));

export function LogoCarouselDemo() {
  return (
    <div className="space-y-3">
      <LogoCarousel label="Áreas que usam o boilerplate" logos={areas} />
      <Text variant="apoio">Para com o mouse em cima, com o Tab ou no botão.</Text>
    </div>
  );
}
