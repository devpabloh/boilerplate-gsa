import { useState } from 'react';
import { Button } from '@/components/Button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/Dialog';
import { InputText } from '@/components/InputText';
import { Text } from '@/components/Text';

export function DialogDemo() {
  const [aberto, setAberto] = useState(false);
  const [resultado, setResultado] = useState('');

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="danger">Excluir projeto</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir o projeto Portal do Servidor?</DialogTitle>
            <DialogDescription>
              As 3 máquinas do projeto serão desligadas e os dados apagados em 30 dias. Não dá para
              desfazer depois desse prazo.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="danger" onClick={() => setResultado('Projeto excluído.')}>
                Excluir projeto
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogTrigger asChild>
          <Button variant="outline">Renomear máquina</Button>
        </DialogTrigger>
        <DialogContent>
          <form
            className="flex flex-col gap-6"
            onSubmit={(e) => {
              e.preventDefault();
              const nome = new FormData(e.currentTarget).get('nome');
              setResultado(`Máquina renomeada para ${String(nome)}.`);
              setAberto(false);
            }}
          >
            <DialogHeader>
              <DialogTitle>Renomear máquina</DialogTitle>
              <DialogDescription>O nome aparece nos relatórios e no painel.</DialogDescription>
            </DialogHeader>
            <InputText label="Novo nome" name="nome" defaultValue="srv-app-01" required />
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancelar</Button>
              </DialogClose>
              <Button type="submit">Salvar</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Text variant="apoio" role="status">
        {resultado}
      </Text>
    </div>
  );
}
