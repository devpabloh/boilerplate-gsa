import { AlertDialog as AlertRadix } from 'radix-ui';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';

// Confirmação que interrompe, para ação irreversível ou de risco.
// Diferente do Dialog: clicar fora NÃO fecha (a pessoa precisa decidir) e o foco
// começa no Cancelar, para um Enter apressado não apagar nada.
// Antes de usar, veja se dá para oferecer "Desfazer" depois: é melhor que perguntar antes.

export const AlertDialog = AlertRadix.Root;
export const AlertDialogTrigger = AlertRadix.Trigger;

export function AlertDialogContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AlertRadix.Content>) {
  return (
    <AlertRadix.Portal>
      <AlertRadix.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-esmaecer motion-reduce:animate-none" />
      <AlertRadix.Content
        className={cn(
          'fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col gap-6 overflow-y-auto',
          'rounded-cartao bg-superficie p-6 text-conteudo shadow-alta dark:border dark:border-contorno',
          'data-[state=open]:animate-surgir motion-reduce:animate-none',
          className
        )}
        {...props}
      >
        {children}
      </AlertRadix.Content>
    </AlertRadix.Portal>
  );
}

export function AlertDialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-2', className)} {...props} />;
}

/** Pergunta direta: "Excluir o projeto Portal do Servidor?" */
export function AlertDialogTitle({
  children,
  ...props
}: React.ComponentProps<typeof AlertRadix.Title>) {
  return (
    <AlertRadix.Title asChild {...props}>
      <Text as="h2" variant="subtitulo">
        {children}
      </Text>
    </AlertRadix.Title>
  );
}

/** O que será perdido, em concreto. É lida junto com o título ao abrir. */
export function AlertDialogDescription({
  children,
  ...props
}: React.ComponentProps<typeof AlertRadix.Description>) {
  return (
    <AlertRadix.Description asChild {...props}>
      <Text variant="corpo" className="text-conteudo-sec">
        {children}
      </Text>
    </AlertRadix.Description>
  );
}

export function AlertDialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex flex-col-reverse gap-3 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}

/** Ganha o foco ao abrir. Texto padrão: "Cancelar". */
export function AlertDialogCancel({
  children = 'Cancelar',
  ...props
}: React.ComponentProps<typeof AlertRadix.Cancel>) {
  return (
    <AlertRadix.Cancel asChild {...props}>
      <Button variant="outline">{children}</Button>
    </AlertRadix.Cancel>
  );
}

type AlertDialogActionProps = Omit<React.ComponentProps<typeof AlertRadix.Action>, 'children'> & {
  /** Verbo + objeto: "Excluir projeto". Nunca "Sim" ou "OK". */
  children: string;
  /** `danger` para apagar, cancelar contrato, revogar acesso. */
  variant?: 'primary' | 'danger';
};

export function AlertDialogAction({
  children,
  variant = 'primary',
  ...props
}: AlertDialogActionProps) {
  return (
    <AlertRadix.Action asChild {...props}>
      <Button variant={variant}>{children}</Button>
    </AlertRadix.Action>
  );
}
