import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Input } from '@/components/Input';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/components/Sheet';
import { Text } from '@/components/Text';

export function SheetDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Editar máquina</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Editar vm-portal-01</SheetTitle>
            <SheetDescription>As mudanças valem depois de reiniciar a máquina.</SheetDescription>
          </SheetHeader>
          <Field label="Nome da máquina" required>
            <Input defaultValue="vm-portal-01" />
          </Field>
          <Field label="Memória (GB)" required>
            <Input type="number" inputMode="numeric" defaultValue={16} min={2} max={64} />
          </Field>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Cancelar</Button>
            </SheetClose>
            <SheetClose asChild>
              <Button>Salvar alterações</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Abrir pela esquerda</Button>
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <Text>Conteúdo do painel esquerdo, como a navegação no celular.</Text>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Abrir por cima</Button>
        </SheetTrigger>
        <SheetContent side="top">
          <SheetHeader>
            <SheetTitle>Aviso de manutenção</SheetTitle>
            <SheetDescription>O SEI fica fora do ar no sábado, das 8h às 12h.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
