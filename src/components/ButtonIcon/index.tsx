import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icons';
import { Tooltip } from '@/components/Tooltip';
import { cn } from '@/utils/cn';

// Quadrado com o mesmo lado da altura do Button: 32, 40 e 48px.
const quadrados = {
  sm: 'w-8 px-0',
  md: 'w-10 px-0',
  lg: 'w-12 px-0'
} as const;

type ButtonIconProps = Omit<React.ComponentProps<typeof Button>, 'children' | 'size'> & {
  icon: LucideIcon;
  size?: keyof typeof quadrados;
  /** Obrigatório: é o único nome do botão para quem usa leitor de tela. Ex.: "Excluir projeto". */
  'aria-label': string;
};

export function ButtonIcon({
  icon,
  size = 'md',
  variant = 'ghost',
  className,
  ...props
}: ButtonIconProps) {
  return (
    // O texto do tooltip já é o nome do botão (aria-label): describe={false} evita a leitura dupla
    <Tooltip content={props['aria-label']} describe={false}>
      <Button size={size} variant={variant} className={cn(quadrados[size], className)} {...props}>
        {!props.loading && <Icon icon={icon} size={size} />}
      </Button>
    </Tooltip>
  );
}
