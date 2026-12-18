import { Button } from '@/components/Button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/Drawer';
import { RadioGroup, RadioGroupItem } from '@/components/RadioGroup';

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Ordenar pedidos</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Ordenar pedidos</DrawerTitle>
          <DrawerDescription>No celular, arraste para baixo para fechar.</DrawerDescription>
        </DrawerHeader>
        <RadioGroup legend="Ordem" defaultValue="recentes">
          <RadioGroupItem value="recentes" label="Mais recentes primeiro" />
          <RadioGroupItem value="antigos" label="Mais antigos primeiro" />
          <RadioGroupItem value="prazo" label="Prazo mais próximo" />
        </RadioGroup>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button>Aplicar</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
