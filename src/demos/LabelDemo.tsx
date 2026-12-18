import { Label } from '@/components/Label';

const campo =
  'h-10 w-full rounded-campo border border-borda-campo bg-transparent px-4 text-corpo text-conteudo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco';

export function LabelDemo() {
  return (
    <div className="grid max-w-xl gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-nome" required>
          Nome completo
        </Label>
        <input id="label-nome" required autoComplete="name" className={campo} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-apelido">Nome social</Label>
        <input id="label-apelido" className={campo} />
      </div>
    </div>
  );
}
