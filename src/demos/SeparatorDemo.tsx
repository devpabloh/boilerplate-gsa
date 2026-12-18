import { Button } from '@/components/Button';
import { Separator } from '@/components/Separator';
import { Text } from '@/components/Text';

export function SeparatorDemo() {
  return (
    <div className="max-w-md space-y-6">
      <div className="space-y-3">
        <Text variant="subtitulo" as="p">
          Portal do Servidor
        </Text>
        <Text variant="apoio">Contracheque, férias e dados funcionais.</Text>
        <Separator />
        <nav aria-label="Atalhos" className="flex h-5 items-center gap-3 text-apoio">
          <a href="#contracheque" className="text-link underline">
            Contracheque
          </a>
          <Separator orientation="vertical" />
          <a href="#ferias" className="text-link underline">
            Férias
          </a>
          <Separator orientation="vertical" />
          <a href="#dados" className="text-link underline">
            Dados
          </a>
        </nav>
      </div>
      <div className="space-y-3">
        <Button className="w-full">Entrar com gov.br</Button>
        <Separator label="ou" />
        <Button variant="outline" className="w-full">
          Entrar com certificado digital
        </Button>
      </div>
    </div>
  );
}
