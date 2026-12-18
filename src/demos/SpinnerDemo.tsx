import { useState } from 'react';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { Spinner } from '@/components/Spinner';

export function SpinnerDemo() {
  const [salvando, setSalvando] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-6">
      <span className="flex items-center gap-3 text-link">
        <Spinner size="sm" />
        <Spinner />
        <Spinner size="lg" />
      </span>
      <Loading label="Buscando processos..." showLabel />
      <Button
        loading={salvando}
        onClick={() => {
          setSalvando(true);
          setTimeout(() => setSalvando(false), 2000);
        }}
      >
        {salvando ? 'Salvando...' : 'Salvar rascunho'}
      </Button>
    </div>
  );
}
