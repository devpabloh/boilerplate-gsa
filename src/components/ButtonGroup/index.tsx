import { Children, cloneElement, isValidElement } from 'react';
import { cn } from '@/utils/cn';

const posicoes = {
  horizontal: {
    primeiro: 'rounded-r-none',
    meio: 'rounded-none',
    ultimo: 'rounded-l-none',
    // Bordas sobrepostas: dois botões outline lado a lado não formam uma linha de 2px
    encostar: '-ml-px'
  },
  vertical: {
    primeiro: 'rounded-b-none',
    meio: 'rounded-none',
    ultimo: 'rounded-t-none',
    encostar: '-mt-px'
  }
} as const;

type ButtonGroupProps = Omit<React.ComponentProps<'div'>, 'role'> & {
  /** Nome do grupo para o leitor de tela, como "Formatação do texto". */
  'aria-label': string;
  orientation?: keyof typeof posicoes;
};

/**
 * Junta botões relacionados numa barra. Os filhos precisam aceitar `className`,
 * como Button e ButtonIcon.
 */
export function ButtonGroup({
  orientation = 'horizontal',
  className,
  children,
  ...props
}: ButtonGroupProps) {
  const itens = Children.toArray(children).filter(isValidElement<{ className?: string }>);
  const p = posicoes[orientation];

  return (
    <div
      role="group"
      className={cn('inline-flex', orientation === 'vertical' ? 'flex-col' : 'flex-row', className)}
      {...props}
    >
      {itens.map((item, i) => {
        const primeiro = i === 0;
        const ultimo = i === itens.length - 1;
        const posicao =
          itens.length === 1 ? '' : primeiro ? p.primeiro : ultimo ? p.ultimo : p.meio;

        return cloneElement(item, {
          className: cn(
            item.props.className,
            posicao,
            !primeiro && p.encostar,
            // O botão focado fica por cima, para o anel de foco não ser coberto pelo vizinho
            'relative focus-visible:z-10'
          )
        });
      })}
    </div>
  );
}
