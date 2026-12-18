import { Children, isValidElement, useState } from 'react';
import { cn } from '@/utils/cn';

// Lista em que o item novo abre espaço e aparece, empurrando os outros. Serve para avisos e
// atividades que chegam com a tela aberta. Os itens do carregamento não animam: só os novos.
// Cada filho precisa de uma `key` estável (o id do registro, nunca o índice).

type AnimatedListProps = React.ComponentProps<'ul'> & {
  /** O que a lista mostra, como "Atividades recentes". */
  label: string;
  /** Faz o leitor de tela falar os itens que chegam. Desligue se chegarem muitos por minuto. */
  announce?: boolean;
};

export function AnimatedList({
  label,
  announce = true,
  className,
  children,
  ...props
}: AnimatedListProps) {
  const itens = Children.toArray(children).filter(isValidElement);
  const [iniciais] = useState(() => new Set(itens.map((i) => i.key)));

  return (
    <div role={announce ? 'log' : undefined} aria-label={announce ? label : undefined}>
      <ul aria-label={announce ? undefined : label} className={className} {...props}>
        {itens.map((item) => {
          const novo = !iniciais.has(item.key);
          return (
            <li
              key={item.key}
              className={cn('grid', novo && 'animate-abrir-item motion-reduce:animate-none')}
            >
              {/* O espaço entre itens fica dentro (pb): assim ele também abre aos poucos */}
              <div
                className={cn(
                  'min-h-0 pb-3',
                  novo && 'animate-recortar motion-reduce:animate-none'
                )}
              >
                {item}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
