import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/AlertDialog';
import { Button } from '@/components/Button';
import { Text } from '@/components/Text';

export function AlertDialogDemo() {
  const [excluido, setExcluido] = useState(false);

  return (
    <div className="flex items-center gap-4">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="danger" disabled={excluido}>
            <Trash2 aria-hidden="true" className="size-4" />
            Excluir projeto
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir o projeto Portal do Servidor?</AlertDialogTitle>
            <AlertDialogDescription>
              As 3 máquinas virtuais e os 12 pedidos deste projeto serão apagados. Não dá para
              desfazer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel />
            <AlertDialogAction variant="danger" onClick={() => setExcluido(true)}>
              Excluir projeto
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Text variant="apoio" role="status">
        {excluido ? 'Projeto excluído.' : ''}
      </Text>
    </div>
  );
}
