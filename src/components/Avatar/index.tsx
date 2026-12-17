import { Avatar as AvatarRadix } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';
import { iniciais } from '@/utils/iniciais';

const avatarVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-marca-suave font-semibold text-link select-none',
  {
    variants: {
      size: {
        sm: 'size-8 text-legenda',
        md: 'size-10 text-apoio',
        lg: 'size-14 text-corpo'
      }
    },
    defaultVariants: { size: 'md' }
  }
);

type AvatarProps = VariantProps<typeof avatarVariants> & {
  /** Nome da pessoa: vira o nome acessível e as iniciais quando não há foto. */
  name: string;
  src?: string;
  className?: string;
};

export function Avatar({ name, src, size, className }: AvatarProps) {
  return (
    // O nome fica na caixa; foto e iniciais são só a aparência dele
    <AvatarRadix.Root
      role="img"
      aria-label={name}
      className={cn(avatarVariants({ size }), className)}
    >
      {src && <AvatarRadix.Image src={src} alt="" className="size-full object-cover" />}
      <AvatarRadix.Fallback aria-hidden="true" delayMs={src ? 600 : 0}>
        {iniciais(name)}
      </AvatarRadix.Fallback>
    </AvatarRadix.Root>
  );
}

type AvatarGroupProps = React.ComponentProps<'div'> & {
  /** Quantos mostrar antes do "+N". */
  max?: number;
  people: { name: string; src?: string }[];
  size?: AvatarProps['size'];
};

export function AvatarGroup({ people, max = 4, size, className, ...props }: AvatarGroupProps) {
  const visiveis = people.slice(0, max);
  const resto = people.length - visiveis.length;

  return (
    <div className={cn('flex -space-x-2', className)} {...props}>
      {visiveis.map((p) => (
        <Avatar key={p.name} {...p} size={size} className="ring-2 ring-superficie" />
      ))}
      {resto > 0 && (
        <span
          role="img"
          aria-label={`mais ${resto} ${resto === 1 ? 'pessoa' : 'pessoas'}`}
          className={cn(
            avatarVariants({ size }),
            'bg-superficie-alt text-conteudo ring-2 ring-superficie'
          )}
        >
          <span aria-hidden="true">+{resto}</span>
        </span>
      )}
    </div>
  );
}
