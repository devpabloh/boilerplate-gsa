import { cva } from 'class-variance-authority';

// Compartilhado por Button e ButtonLink
export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-campo font-medium transition-colors ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco ' +
    'disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      // `not-disabled:hover:` para o botão desabilitado não reagir ao mouse (e funcionar em <a>)
      variant: {
        primary: 'bg-marca text-sobre-marca not-disabled:hover:bg-marca-forte',
        outline:
          'border border-marca bg-transparent text-link not-disabled:hover:bg-marca-forte not-disabled:hover:text-sobre-marca',
        danger: 'bg-perigo text-sobre-marca not-disabled:hover:bg-perigo-forte',
        ghost: 'bg-transparent text-link not-disabled:hover:bg-marca-suave'
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-8 text-base'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md'
    }
  }
);
