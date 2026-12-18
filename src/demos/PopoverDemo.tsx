import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/Button';
import { Checkbox } from '@/components/Checkbox';
import { FieldSet } from '@/components/Field';
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@/components/Popover';
import { Text } from '@/components/Text';

const situacoes = ['Em análise', 'Aprovado', 'Recusado'];

export function PopoverDemo() {
  const [filtro, setFiltro] = useState<string[]>(['Em análise']);
  const [rascunho, setRascunho] = useState(filtro);

  return (
    <div className="flex items-center gap-4">
      <Popover onOpenChange={(aberto) => aberto && setRascunho(filtro)}>
        <PopoverTrigger asChild>
          <Button variant="outline">
            <SlidersHorizontal aria-hidden="true" className="size-4" />
            Filtros{filtro.length > 0 && ` (${filtro.length})`}
          </Button>
        </PopoverTrigger>
        <PopoverContent title="Filtrar pedidos">
          <FieldSet legend="Situação" className="gap-2">
            {situacoes.map((s) => (
              <Checkbox
                key={s}
                label={s}
                checked={rascunho.includes(s)}
                onCheckedChange={(v) =>
                  setRascunho((r) => (v ? [...r, s] : r.filter((x) => x !== s)))
                }
              />
            ))}
          </FieldSet>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setRascunho([])}>
              Limpar
            </Button>
            <PopoverClose asChild>
              <Button size="sm" onClick={() => setFiltro(rascunho)}>
                Aplicar
              </Button>
            </PopoverClose>
          </div>
        </PopoverContent>
      </Popover>
      <Text variant="apoio">Mostrando: {filtro.length ? filtro.join(', ') : 'todos'}</Text>
    </div>
  );
}
