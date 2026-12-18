import { Field } from '@/components/Field';
import { useFieldControl } from '@/components/Field/contexto';
import { campoEstilo } from '@/components/Field/estilos';
import { cn } from '@/utils/cn';

// Qualquer controle vira compatível com o Field usando o useFieldControl
function CampoDeExemplo(props: React.ComponentProps<'input'>) {
  const ligado = useFieldControl(props);
  return <input {...ligado} className={cn(campoEstilo, 'h-10 px-4')} />;
}

export function FieldDemo() {
  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Field label="E-mail institucional" hint="Termina em @pe.gov.br." required>
        <CampoDeExemplo type="email" autoComplete="email" defaultValue="ana.lima@pe.gov.br" />
      </Field>
      <Field label="CPF" error="Digite os 11 números do CPF." required>
        <CampoDeExemplo inputMode="numeric" defaultValue="123.456" />
      </Field>
    </div>
  );
}
