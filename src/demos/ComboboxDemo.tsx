import { useState } from 'react';
import { Combobox } from '@/components/Combobox';
import { normalizar } from '@/utils/normalizar';

const municipios = [
  'Abreu e Lima',
  'Arcoverde',
  'Cabo de Santo Agostinho',
  'Camaragibe',
  'Caruaru',
  'Garanhuns',
  'Goiana',
  'Igarassu',
  'Ipojuca',
  'Jaboatão dos Guararapes',
  'Olinda',
  'Paulista',
  'Petrolina',
  'Recife',
  'Salgueiro',
  'Santa Cruz do Capibaribe',
  'São Lourenço da Mata',
  'Serra Talhada',
  'Vitória de Santo Antão'
].map((nome) => ({ value: normalizar(nome).replace(/\s+/g, '-'), label: nome }));

export function ComboboxDemo() {
  const [municipio, setMunicipio] = useState('');

  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Combobox
        label="Município"
        hint="Digite para buscar; acentos não importam."
        options={municipios}
        value={municipio}
        onValueChange={setMunicipio}
        placeholder="Selecione o município"
        searchPlaceholder="Buscar município"
        emptyText="Nenhum município encontrado."
        required
      />
      <Combobox
        label="Órgão"
        options={[
          { value: 'ati', label: 'ATI – Agência Estadual de Tecnologia da Informação' },
          { value: 'ses', label: 'Secretaria de Saúde' },
          { value: 'see', label: 'Secretaria de Educação e Esportes' }
        ]}
        error="Escolha o órgão responsável."
      />
    </div>
  );
}
