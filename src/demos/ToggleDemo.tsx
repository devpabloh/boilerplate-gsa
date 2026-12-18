import { useState } from 'react';
import { Bold, Italic, Star, Underline } from 'lucide-react';
import { Toggle } from '@/components/Toggle';

export function ToggleDemo() {
  const [favorito, setFavorito] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-6">
      <div role="group" aria-label="Formatação" className="flex gap-1">
        <Toggle aria-label="Negrito" size="sm">
          <Bold aria-hidden="true" />
        </Toggle>
        <Toggle aria-label="Itálico" size="sm">
          <Italic aria-hidden="true" />
        </Toggle>
        <Toggle aria-label="Sublinhado" size="sm" disabled>
          <Underline aria-hidden="true" />
        </Toggle>
      </div>
      <Toggle variant="outline" pressed={favorito} onPressedChange={setFavorito}>
        <Star aria-hidden="true" className={favorito ? 'fill-current' : undefined} />
        Favoritar
      </Toggle>
    </div>
  );
}
