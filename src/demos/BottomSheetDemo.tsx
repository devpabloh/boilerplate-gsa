import { useState } from 'react';
import { Download, Pencil, Share2, Trash2 } from 'lucide-react';
import {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetTitle,
  BottomSheetTrigger
} from '@/components/BottomSheet';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';

const acoes = [
  { icone: Pencil, nome: 'Editar' },
  { icone: Share2, nome: 'Compartilhar' },
  { icone: Download, nome: 'Baixar PDF' },
  { icone: Trash2, nome: 'Excluir', perigo: true }
];

export function BottomSheetDemo() {
  const [escolha, setEscolha] = useState('');

  return (
    <div className="flex flex-wrap items-center gap-4">
      <BottomSheet>
        <BottomSheetTrigger asChild>
          <Button variant="outline">Ações do documento</Button>
        </BottomSheetTrigger>
        <BottomSheetContent>
          <BottomSheetTitle>termo-de-abertura.pdf</BottomSheetTitle>
          <BottomSheetDescription>
            Arraste para baixo ou toque fora para fechar.
          </BottomSheetDescription>
          <ul className="-mx-2 flex flex-col">
            {acoes.map(({ icone, nome, perigo }) => (
              <li key={nome}>
                <BottomSheetClose asChild>
                  <button
                    type="button"
                    onClick={() => setEscolha(nome)}
                    className={`flex h-12 w-full cursor-pointer items-center gap-3 rounded-campo px-2 text-left hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-foco ${perigo ? 'text-erro' : 'text-conteudo'}`}
                  >
                    <Icon icon={icone} />
                    {nome}
                  </button>
                </BottomSheetClose>
              </li>
            ))}
          </ul>
        </BottomSheetContent>
      </BottomSheet>
      <Text variant="apoio" role="status">
        {escolha && `Escolhido: ${escolha}`}
      </Text>
    </div>
  );
}
