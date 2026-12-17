import { useState } from 'react';
import { InputText } from '@/components/InputText';
import { Marker, MarkerText } from '@/components/Marker';
import { Text } from '@/components/Text';
import { normalizar } from '@/utils/normalizar';

const avisos = [
  'Manutenção programada no servidor de arquivos no sábado.',
  'Nova versão do Portal do Servidor disponível.',
  'A manutenção da rede da Secretaria de Saúde foi concluída.'
];

export function MarkerDemo() {
  const [busca, setBusca] = useState('manutencao');
  const achados = avisos.filter((a) => normalizar(a).includes(normalizar(busca).trim()));

  return (
    <div className="max-w-xl space-y-4">
      <Text>
        O prazo para o envio é <Marker>sexta-feira, 20 de dezembro</Marker>.
      </Text>
      <InputText
        label="Buscar nos avisos"
        hint="A busca ignora acentos."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        required
      />
      <Text variant="apoio" role="status">
        {achados.length} {achados.length === 1 ? 'aviso encontrado' : 'avisos encontrados'}
      </Text>
      <ul className="list-disc space-y-1 pl-5">
        {achados.map((a) => (
          <li key={a}>
            <MarkerText query={busca}>{a}</MarkerText>
          </li>
        ))}
      </ul>
    </div>
  );
}
