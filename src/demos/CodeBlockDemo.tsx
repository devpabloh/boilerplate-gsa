import { CodeBlock } from '@/components/CodeBlock';

const exemplo = `import { Button } from '@/components/Button';

// Botão que envia o formulário
export function Salvar({ salvando }: { salvando: boolean }) {
  return (
    <Button type="submit" loading={salvando}>
      Salvar alterações
    </Button>
  );
}`;

export function CodeBlockDemo() {
  return (
    <div className="grid max-w-3xl gap-6">
      <CodeBlock title="Salvar.tsx" code={exemplo} showLineNumbers />
      <CodeBlock
        title="bash"
        highlight={false}
        code="npm install && npm run dev -- --host 0.0.0.0 --port 5173 --strictPort --open /projetos/portal-do-servidor"
      />
    </div>
  );
}
