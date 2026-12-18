import { useState } from 'react';
import { Eye, EyeOff, Search, X } from 'lucide-react';
import { Field } from '@/components/Field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from '@/components/InputGroup';

export function InputGroupDemo() {
  const [verSenha, setVerSenha] = useState(false);
  const [busca, setBusca] = useState('portal');

  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Field label="Senha" hint="Mínimo de 12 caracteres." required>
        <InputGroup>
          <InputGroupInput type={verSenha ? 'text' : 'password'} autoComplete="current-password" />
          {/* Rótulo fixo + aria-pressed: o leitor de tela diz "Mostrar senha, pressionado" */}
          <InputGroupButton
            icon={verSenha ? EyeOff : Eye}
            aria-label="Mostrar senha"
            aria-pressed={verSenha}
            onClick={() => setVerSenha((v) => !v)}
          />
        </InputGroup>
      </Field>

      <Field label="Buscar projetos">
        <InputGroup>
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput type="search" value={busca} onChange={(e) => setBusca(e.target.value)} />
          {busca && (
            <InputGroupButton icon={X} aria-label="Limpar busca" onClick={() => setBusca('')} />
          )}
        </InputGroup>
      </Field>

      <Field label="Valor mensal (R$)">
        <InputGroup>
          <InputGroupAddon>R$</InputGroupAddon>
          <InputGroupInput
            inputMode="decimal"
            placeholder="0,00"
            className="text-right tabular-nums"
          />
        </InputGroup>
      </Field>

      <Field
        label="Endereço do site (termina em .pe.gov.br)"
        error="Use só letras minúsculas, números e hífen."
      >
        <InputGroup>
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput defaultValue="Portal_Servidor" autoComplete="off" />
          <InputGroupAddon>.pe.gov.br</InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  );
}
