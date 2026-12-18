import { useEffect, useState } from 'react';
import { Button } from '@/components/Button';
import { Progress } from '@/components/Progress';

export function ProgressDemo() {
  const [enviados, setEnviados] = useState(3);
  const [rodando, setRodando] = useState(false);

  const ativo = rodando && enviados < 12;

  useEffect(() => {
    if (!ativo) return;
    const t = setInterval(() => setEnviados((n) => Math.min(12, n + 1)), 400);
    return () => clearInterval(t);
  }, [ativo]);

  return (
    <div className="max-w-md space-y-6">
      <Progress
        label="Enviando documentos"
        value={enviados}
        max={12}
        tone={enviados === 12 ? 'success' : 'default'}
        formatValue={(v, m) => `${v} de ${m} arquivos`}
      />
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          setEnviados(0);
          setRodando(true);
        }}
        disabled={ativo}
      >
        Enviar de novo
      </Button>
      <Progress label="Gerando relatório anual" value={null} />
      <Progress label="Importação da folha" value={68} />
    </div>
  );
}
