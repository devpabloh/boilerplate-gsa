import { useState } from 'react';
import { Field } from '@/components/Field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue
} from '@/components/Select';
import { Text } from '@/components/Text';

export function SelectDemo() {
  const [fuso, setFuso] = useState('');

  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <div className="space-y-2">
        <Field
          label="Fuso horário dos relatórios"
          hint="Fernando de Noronha tem uma hora a mais."
          required
        >
          <Select value={fuso} onValueChange={setFuso} required>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o fuso" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Pernambuco</SelectLabel>
                <SelectItem value="America/Recife">Recife (UTC−3)</SelectItem>
                <SelectItem value="America/Noronha">Fernando de Noronha (UTC−2)</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>Outros</SelectLabel>
                <SelectItem value="America/Sao_Paulo">Brasília (UTC−3)</SelectItem>
                <SelectItem value="America/Manaus">Manaus (UTC−4)</SelectItem>
                <SelectItem value="UTC" disabled>
                  UTC (indisponível)
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Text variant="apoio">Valor: {fuso || '—'}</Text>
      </div>
      <Field label="Frequência do backup" error="Escolha a frequência.">
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="diario">Diário</SelectItem>
            <SelectItem value="semanal">Semanal</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
