import { Cloud, Database, Server } from 'lucide-react';
import { CardDescription, CardTitle } from '@/components/Card';
import { Icon } from '@/components/Icons';
import { TiltCard, TiltCardLayer } from '@/components/TiltCard';

const servicos = [
  { icone: Server, nome: 'Máquina virtual', texto: 'Servidor pronto para o seu sistema.' },
  { icone: Database, nome: 'Banco de dados', texto: 'Com cópia de segurança todo dia.' },
  { icone: Cloud, nome: 'Arquivos', texto: 'Espaço para documentos e imagens.' }
];

export function TiltCardDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {servicos.map((s) => (
        <TiltCard key={s.nome}>
          <TiltCardLayer depth={40}>
            <Icon icon={s.icone} size="lg" className="text-link" />
          </TiltCardLayer>
          <TiltCardLayer depth={20} className="space-y-1">
            <CardTitle as="h3">{s.nome}</CardTitle>
            <CardDescription>{s.texto}</CardDescription>
          </TiltCardLayer>
        </TiltCard>
      ))}
    </div>
  );
}
