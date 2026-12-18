import { useId } from 'react';
import { CircleAlert } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Label } from '@/components/Label';
import { cn } from '@/utils/cn';
import { CampoContexto } from './contexto';

type Comum = {
  /** Orientação, abaixo do rótulo: formato esperado, limite, exemplo. */
  hint?: React.ReactNode;
  /** Diga como corrigir: "Digite os 11 números do CPF." */
  error?: React.ReactNode;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
};

function Dica({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-legenda text-conteudo-sec">
      {children}
    </p>
  );
}

function Erro({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="flex items-center gap-1 text-legenda font-medium text-erro">
      <Icon icon={CircleAlert} size="sm" />
      {children}
    </p>
  );
}

type FieldProps = Comum & {
  label: React.ReactNode;
  /** Id do controle. Sem ele, o Field gera um. */
  id?: string;
};

/**
 * Campo de formulário: rótulo, dica, controle e erro, já ligados entre si.
 * O controle dentro (Input, Textarea, NativeSelect, Select...) recebe id,
 * aria-describedby, aria-invalid e required sozinho.
 */
export function Field({ label, hint, error, required, id, className, children }: FieldProps) {
  const gerado = useId();
  const campoId = id ?? gerado;
  const descricao =
    [hint && `${campoId}-dica`, error && `${campoId}-erro`].filter(Boolean).join(' ') || undefined;

  return (
    <CampoContexto
      value={{ id: campoId, descricao, invalido: Boolean(error), obrigatorio: required }}
    >
      <div className={cn('flex flex-col gap-2', className)}>
        <Label htmlFor={campoId} required={required}>
          {label}
        </Label>
        {hint && <Dica id={`${campoId}-dica`}>{hint}</Dica>}
        {children}
        {error && <Erro id={`${campoId}-erro`}>{error}</Erro>}
      </div>
    </CampoContexto>
  );
}

type FieldSetProps = Comum & {
  legend: React.ReactNode;
};

/**
 * Grupo de controles com uma pergunta só (rádios, caixas de seleção, data em 3 partes).
 * fieldset + legend: o leitor de tela lê a pergunta ao entrar no grupo.
 */
export function FieldSet({ legend, hint, error, required, className, children }: FieldSetProps) {
  const id = useId();
  const descricao =
    [hint && `${id}-dica`, error && `${id}-erro`].filter(Boolean).join(' ') || undefined;

  return (
    <fieldset
      aria-describedby={descricao}
      aria-invalid={error ? true : undefined}
      className={cn('flex flex-col gap-3', className)}
    >
      <legend className="mb-2 text-apoio font-medium text-conteudo">
        {legend}
        {required ? (
          <span aria-hidden="true" className="text-erro">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-conteudo-sec"> (opcional)</span>
        )}
      </legend>
      {hint && <Dica id={`${id}-dica`}>{hint}</Dica>}
      {children}
      {error && <Erro id={`${id}-erro`}>{error}</Erro>}
    </fieldset>
  );
}
