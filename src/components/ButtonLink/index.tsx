import type { VariantProps } from 'class-variance-authority';
import { Link } from 'react-router';
import { buttonVariants } from '@/components/Button/estilos';
import { cn } from '@/utils/cn';

type ButtonLinkProps = React.ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>;

/**
 * Link com aparência de botão, para a ação principal que leva a outra tela.
 * Regra: navegar é link (abre em nova aba, tem endereço); fazer algo é <Button>.
 */
export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
