import { useEffect, useMemo, useRef, useState } from 'react';
import { highlight } from 'sugar-high';
import { Check, Copy } from 'lucide-react';
import { ButtonIcon } from '@/components/ButtonIcon';
import { ScrollArea } from '@/components/ScrollArea';
import { cn } from '@/utils/cn';

type CodeBlockProps = {
  code: string;
  /** Nome do arquivo ou linguagem, no topo do bloco: "vite.config.ts", "bash". */
  title?: string;
  /** O realce funciona para JS, TS, JSX e linguagens parecidas. Desligue para bash, JSON etc. */
  highlight?: boolean;
  showLineNumbers?: boolean;
  className?: string;
};

export function CodeBlock({
  code,
  title,
  highlight: realcar = true,
  showLineNumbers = false,
  className
}: CodeBlockProps) {
  const texto = code.replace(/\n$/, '');
  // O sugar-high escapa <, > e & do código: o HTML gerado só tem os <span> do realce
  const html = useMemo(() => (realcar ? highlight(texto) : null), [realcar, texto]);
  const [copiado, setCopiado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copiar() {
    await navigator.clipboard.writeText(texto);
    setCopiado(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <div
      data-linhas={showLineNumbers || undefined}
      className={cn(
        'code-block overflow-hidden rounded-campo border border-contorno-suave bg-(--codigo-fundo)',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-contorno-suave py-1 pr-1 pl-4">
        <span className="truncate font-mono text-legenda text-conteudo-sec">{title}</span>
        <ButtonIcon
          icon={copiado ? Check : Copy}
          size="sm"
          aria-label={copiado ? 'Código copiado' : 'Copiar código'}
          onClick={copiar}
        />
        {/* Anuncia a cópia sem depender do rótulo do botão mudar */}
        <span role="status" className="sr-only">
          {copiado ? 'Código copiado' : ''}
        </span>
      </div>

      <ScrollArea label={title ? `Código: ${title}` : 'Código'} orientation="horizontal">
        <pre className="p-4 font-mono text-apoio leading-relaxed text-conteudo">
          {html ? <code dangerouslySetInnerHTML={{ __html: html }} /> : <code>{texto}</code>}
        </pre>
      </ScrollArea>
    </div>
  );
}
