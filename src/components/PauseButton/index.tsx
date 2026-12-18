import { Pause, Play } from 'lucide-react';
import { ButtonIcon } from '@/components/ButtonIcon';
import { cn } from '@/utils/cn';

type PauseButtonProps = Omit<
  React.ComponentProps<typeof ButtonIcon>,
  'icon' | 'aria-label' | 'onClick'
> & {
  paused: boolean;
  onToggle: () => void;
  /** O que se move, para completar o nome do botão. Ex.: "animação do fundo". */
  subject?: string;
};

/** Pausa e retoma uma animação contínua. Use com o hook useMovimento. */
export function PauseButton({
  paused,
  onToggle,
  subject = 'animação',
  size = 'sm',
  variant = 'outline',
  className,
  ...props
}: PauseButtonProps) {
  return (
    <ButtonIcon
      icon={paused ? Play : Pause}
      aria-label={`${paused ? 'Retomar' : 'Pausar'} ${subject}`}
      size={size}
      variant={variant}
      onClick={onToggle}
      className={cn('bg-superficie', className)}
      {...props}
    />
  );
}
