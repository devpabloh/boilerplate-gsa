import { useId } from 'react';
import { Switch as SwitchRadix } from 'radix-ui';
import { cn } from '@/utils/cn';

type SwitchProps = Omit<React.ComponentProps<typeof SwitchRadix.Root>, 'children'> & {
  /** Sempre visível. Descreva o que fica ligado: "Receber avisos por e-mail". */
  label: string;
  /** Explica o efeito, abaixo do rótulo. */
  description?: string;
};

/**
 * Liga e desliga algo com efeito imediato. Se a mudança só vale depois de "Salvar",
 * use um checkbox: o switch promete que já aconteceu.
 */
export function Switch({ label, description, id, className, ...props }: SwitchProps) {
  const idGerado = useId();
  const switchId = id ?? idGerado;
  const descricaoId = `${switchId}-descricao`;

  return (
    <div className={cn('flex items-start justify-between gap-4', className)}>
      <div className="flex flex-col gap-1">
        <label htmlFor={switchId} className="cursor-pointer text-corpo text-conteudo">
          {label}
        </label>
        {description && (
          <p id={descricaoId} className="text-apoio text-conteudo-sec">
            {description}
          </p>
        )}
      </div>

      <SwitchRadix.Root
        id={switchId}
        aria-describedby={description ? descricaoId : undefined}
        className={cn(
          // Trilho de 44×24px: a área de toque mínima da WCAG é 24px
          'peer relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors',
          // Desligado: cinza da borda de campo (3,27:1 com a página). Ligado: azul do link
          'bg-borda-campo data-[state=checked]:bg-link',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
          'disabled:cursor-not-allowed disabled:opacity-50'
        )}
        {...props}
      >
        <SwitchRadix.Thumb
          className={cn(
            'block size-5 translate-x-0.5 rounded-full bg-superficie shadow-sm transition-transform',
            'data-[state=checked]:translate-x-[1.375rem] motion-reduce:transition-none'
          )}
        />
      </SwitchRadix.Root>
    </div>
  );
}
