import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

const tamanhos = {
  sm: 16,
  md: 20,
  lg: 24
} as const;

type IconProps = {
  /** O ícone do lucide-react: `import { Trash2 } from 'lucide-react'`. */
  icon: LucideIcon;
  size?: keyof typeof tamanhos;
  /**
   * Só quando o ícone sozinho transmite informação. Sem `label`, ele é decorativo e o leitor
   * de tela o ignora. Em botão só com ícone, o nome vai no botão (`aria-label`), não aqui.
   */
  label?: string;
  className?: string;
};

export function Icon({ icon: LucideComponent, size = 'md', label, className }: IconProps) {
  const acessibilidade = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true as const, focusable: false as const };

  return (
    <LucideComponent
      size={tamanhos[size]}
      className={cn('shrink-0', className)}
      {...acessibilidade}
    />
  );
}
