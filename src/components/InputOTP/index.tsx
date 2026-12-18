import { OTPInput, REGEXP_ONLY_DIGITS, type SlotProps } from 'input-otp';
import { useFieldControl } from '@/components/Field/contexto';
import { cn } from '@/utils/cn';

type InputOTPProps = {
  /** Quantidade de caracteres do código. */
  length?: number;
  /** Divide as caixas em grupos, como 3 + 3 para um código de 6. */
  groupSize?: number;
  value?: string;
  onChange?: (value: string) => void;
  /** Chamado quando o código fica completo: bom momento para verificar sozinho. */
  onComplete?: (value: string) => void;
  /** Padrão: só números. */
  pattern?: string;
  disabled?: boolean;
  id?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
};

function Caixa({ char, isActive, hasFakeCaret, invalido }: SlotProps & { invalido: boolean }) {
  return (
    <div
      className={cn(
        'relative flex size-12 items-center justify-center border-y border-r border-borda-campo bg-superficie text-subtitulo font-semibold text-conteudo tabular-nums transition-colors',
        'first:rounded-l-campo first:border-l last:rounded-r-campo',
        // A caixa ativa ganha o anel de foco, já que o campo de verdade é invisível
        isActive && 'z-10 outline-2 outline-offset-2 outline-foco',
        invalido && 'border-erro first:border-l-erro'
      )}
    >
      {char}
      {hasFakeCaret && (
        <span
          aria-hidden="true"
          className="h-6 w-px animate-pulse bg-conteudo motion-reduce:animate-none"
        />
      )}
    </div>
  );
}

/**
 * Código de verificação (SMS, e-mail, autenticador). Por baixo é um campo só: colar o código
 * inteiro funciona, assim como o preenchimento automático do SMS (autocomplete="one-time-code")
 * e os gerenciadores de senha (WCAG 3.3.8).
 */
export function InputOTP({
  length = 6,
  groupSize = 3,
  pattern = REGEXP_ONLY_DIGITS,
  onChange,
  ...props
}: InputOTPProps) {
  const ligado = useFieldControl(props);
  const grupos = Array.from({ length: Math.ceil(length / groupSize) }, (_, g) => [
    g * groupSize,
    Math.min(length, (g + 1) * groupSize)
  ]);

  return (
    <OTPInput
      {...ligado}
      maxLength={length}
      pattern={pattern}
      inputMode={pattern === REGEXP_ONLY_DIGITS ? 'numeric' : 'text'}
      autoComplete="one-time-code"
      onChange={(v: string) => onChange?.(v)}
      containerClassName={cn(
        'group flex items-center gap-2 has-disabled:opacity-50',
        ligado['aria-invalid'] && 'aria-invalid'
      )}
      render={({ slots }) => (
        <>
          {grupos.map(([de, ate], g) => (
            <div key={de} className="flex items-center gap-2">
              {g > 0 && (
                <span aria-hidden="true" className="h-0.5 w-3 rounded-full bg-borda-campo" />
              )}
              <div className="flex">
                {slots.slice(de, ate).map((slot, i) => (
                  <Caixa key={de + i} {...slot} invalido={Boolean(ligado['aria-invalid'])} />
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    />
  );
}
