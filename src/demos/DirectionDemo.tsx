import { useState } from 'react';
import { Direction } from '@/components/Direction';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/Tabs';
import { Text } from '@/components/Text';
import { ToggleGroup, ToggleGroupItem } from '@/components/ToggleGroup';

export function DirectionDemo() {
  const [dir, setDir] = useState<'ltr' | 'rtl'>('rtl');

  return (
    <div className="space-y-4">
      <ToggleGroup
        type="single"
        aria-label="Direção do texto"
        value={dir}
        onValueChange={(v) => v && setDir(v as 'ltr' | 'rtl')}
      >
        <ToggleGroupItem value="ltr">Esquerda → direita</ToggleGroupItem>
        <ToggleGroupItem value="rtl">Direita → esquerda</ToggleGroupItem>
      </ToggleGroup>
      <Direction dir={dir} className="max-w-xl rounded-cartao border border-contorno p-4">
        <Tabs defaultValue="um">
          <TabsList aria-label="Exemplo de abas">
            <TabsTrigger value="um">Primeira</TabsTrigger>
            <TabsTrigger value="dois">Segunda</TabsTrigger>
            <TabsTrigger value="tres">Terceira</TabsTrigger>
          </TabsList>
          <TabsContent value="um">
            <Text>Em direita → esquerda, a primeira aba fica à direita e a seta ← avança.</Text>
          </TabsContent>
          <TabsContent value="dois">
            <Text>Segunda aba.</Text>
          </TabsContent>
          <TabsContent value="tres">
            <Text>Terceira aba.</Text>
          </TabsContent>
        </Tabs>
      </Direction>
    </div>
  );
}
