import { useFieldControl } from '@/components/Field/contexto';
import { ButtonIcon } from '@/components/ButtonIcon';
import { cn } from '@/utils/cn';

// Campo com coisas grudadas: prefixo/sufixo de texto, ícone ou botão.
// A borda e o anel de foco ficam no grupo, para parecer um campo só.
// Textos do grupo são aria-hidden (o leitor de tela os pula no modo formulário):
// ponha a unidade no rótulo, como "Valor (R$)" ou "Endereço do site (termina em .pe.gov.br)".

export function InputGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'flex h-10 w-full items-center rounded-campo border border-borda-campo bg-transparent text-conteudo transition-colors',
        'hover:border-conteudo has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-foco',
        'has-[input[aria-invalid=true]]:border-erro has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
        className
      )}
      {...props}
    />
  );
}

export function InputGroupInput({ className, ...props }: React.ComponentProps<'input'>) {
  const ligado = useFieldControl(props);
  return (
    <input
      {...ligado}
      className={cn(
        // w-0 + flex-1: ocupa o que sobra, sem a largura mínima intrínseca do input (~20 caracteres)
        'h-full w-0 min-w-0 flex-1 bg-transparent px-4 text-corpo outline-none placeholder:text-placeholder disabled:cursor-not-allowed',
        // Sem padding do lado em que há um complemento
        'not-first:pl-0 not-last:pr-0',
        className
      )}
    />
  );
}

/** Texto ou ícone ao lado do campo. Decorativo para o leitor de tela. */
export function InputGroupAddon({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center px-3 text-apoio text-conteudo-sec select-none [&_svg]:size-4',
        className
      )}
      {...props}
    />
  );
}

/** Botão dentro do campo (mostrar senha, limpar, copiar). Exige aria-label. */
export function InputGroupButton(props: React.ComponentProps<typeof ButtonIcon>) {
  return <ButtonIcon size="sm" variant="ghost" className="mx-1 shrink-0" {...props} />;
}
