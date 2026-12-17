import { cva, type VariantProps } from 'class-variance-authority';
import { CircleCheck, CircleX, Info, TriangleAlert, type LucideIcon } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';

// Equivale ao Message da SETD: aviso que fica na página até a situação mudar.
// Para confirmação passageira, use um toast; para erro de campo, o `error` do InputText.
const alertVariants = cva('flex gap-3 rounded-campo p-4 text-conteudo', {
  variants: {
    variant: {
      info: 'bg-info-fundo',
      // No escuro, o link oficial dá 2,97:1 sobre o verde. Redefinir a variável aqui corrige
      // links e botões outline e ghost dentro deste alerta, sem mexer nos componentes.
      success: 'bg-sucesso-fundo dark:[--color-text-link:var(--color-text-default)]',
      warning: 'bg-alerta-fundo',
      danger: 'bg-erro-fundo'
    }
  },
  defaultVariants: {
    variant: 'info'
  }
});

type AlertVariant = NonNullable<VariantProps<typeof alertVariants>['variant']>;

const iconePadrao: Record<AlertVariant, { icon: LucideIcon; cor: string }> = {
  info: { icon: Info, cor: 'text-link' },
  // No escuro, o verde oficial dá 2,24:1 sobre o fundo verde; o ícone usa a cor do texto
  success: { icon: CircleCheck, cor: 'text-sucesso dark:text-conteudo' },
  warning: { icon: TriangleAlert, cor: 'text-alerta' },
  danger: { icon: CircleX, cor: 'text-erro' }
};

type AlertProps = React.ComponentProps<'div'> &
  VariantProps<typeof alertVariants> & {
    /** Troca o ícone da variante. Use `null` para não mostrar ícone. */
    icon?: LucideIcon | null;
  };

/**
 * `role`: deixe sem quando o alerta já está na página ao carregar. Se ele aparecer depois de
 * uma ação, use role="status"; role="alert" só para o que é urgente, porque interrompe a leitura.
 */
export function Alert({ variant, icon, className, children, ...props }: AlertProps) {
  const padrao = iconePadrao[variant ?? 'info'];
  const IconeEscolhido = icon === undefined ? padrao.icon : icon;

  return (
    <div className={cn(alertVariants({ variant }), className)} {...props}>
      {IconeEscolhido && (
        // mt-0.5 alinha o ícone de 20px com a primeira linha do título, que tem 24px
        <Icon icon={IconeEscolhido} className={cn('mt-0.5', padrao.cor)} />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
    </div>
  );
}

type AlertTitleProps = React.HTMLAttributes<HTMLElement> & {
  /** Use um título (h2 a h4) só se o alerta for uma seção da página. */
  as?: 'p' | 'h2' | 'h3' | 'h4';
};

export function AlertTitle({ as = 'p', className, ...props }: AlertTitleProps) {
  return <Text as={as} className={cn('font-bold', className)} {...props} />;
}

export function AlertDescription({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  // Texto principal, não o secundário: no verde escuro o secundário dá 4,31:1, abaixo de 4,5:1
  return <Text variant="apoio" className={cn('text-conteudo', className)} {...props} />;
}

export function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('mt-2 flex flex-wrap gap-2', className)} {...props} />;
}
