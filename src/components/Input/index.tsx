import { cva, type VariantProps } from 'class-variance-authority';
import { useFieldControl } from '@/components/Field/contexto';
import { campoEstilo } from '@/components/Field/estilos';
import { cn } from '@/utils/cn';

const inputVariants = cva(campoEstilo, {
  variants: {
    size: {
      sm: 'h-8 px-3',
      md: 'h-10 px-4',
      lg: 'h-12 px-4'
    }
  },
  defaultVariants: { size: 'md' }
});

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & VariantProps<typeof inputVariants>;

/**
 * Campo de texto. Use dentro de um <Field> para ganhar rótulo, dica e erro.
 * Acerte type, inputMode e autoComplete: o teclado do celular e o preenchimento
 * automático dependem deles (ex.: CPF → inputMode="numeric", e-mail → type="email").
 */
export function Input({ size, className, ...props }: InputProps) {
  const ligado = useFieldControl(props);
  return <input {...ligado} className={cn(inputVariants({ size }), className)} />;
}
