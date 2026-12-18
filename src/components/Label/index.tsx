import { cn } from '@/utils/cn';

type LabelProps = React.ComponentProps<'label'> & {
  /** Mostra o * (escondido do leitor de tela, que já ouve "obrigatório" do campo). */
  required?: boolean;
  /** Mostra "(opcional)" quando não é obrigatório. Desligue em formulários todo opcional. */
  showOptional?: boolean;
};

/**
 * Rótulo de campo, sempre visível acima dele. O placeholder nunca substitui o rótulo:
 * some ao digitar e tem contraste baixo.
 */
export function Label({
  required,
  showOptional = true,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label className={cn('text-apoio font-medium text-conteudo', className)} {...props}>
      {children}
      {required ? (
        <span aria-hidden="true" className="text-erro">
          {' '}
          *
        </span>
      ) : (
        showOptional && <span className="font-normal text-conteudo-sec"> (opcional)</span>
      )}
    </label>
  );
}
