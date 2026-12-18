import { Dialog as DialogRadix } from 'radix-ui';
import { BottomSheet, BottomSheetContent } from '@/components/BottomSheet';
import {
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle
} from '@/components/Sheet';
import { useMediaQuery } from '@/hooks/useMediaQuery';

// Gaveta responsiva: no celular sobe da borda de baixo (perto do polegar, fecha arrastando);
// do tablet para cima vira painel lateral à direita. Mesma API nos dois casos.
// Por baixo é sempre um Dialog modal. Para fixar um lado, use Sheet ou BottomSheet direto.

export const Drawer = BottomSheet;
export const DrawerTrigger = DialogRadix.Trigger;
export const DrawerClose = DialogRadix.Close;
export const DrawerHeader = SheetHeader;
export const DrawerTitle = SheetTitle;
export const DrawerDescription = SheetDescription;
export const DrawerFooter = SheetFooter;

export function DrawerContent(props: React.ComponentProps<typeof SheetContent>) {
  const grande = useMediaQuery('(min-width: 768px)');
  return grande ? <SheetContent side="right" {...props} /> : <BottomSheetContent {...props} />;
}
