import { cn } from '@/utils/cn';
import { normalizar } from '@/utils/normalizar';

// Marca-texto. Use <Marker> para destacar um trecho fixo, ou <MarkerText> para destacar
// os termos de uma busca dentro de um texto.

export function Marker({ className, ...props }: React.ComponentProps<'mark'>) {
  return (
    <mark
      // Fundo amarelo de aviso da SETD com texto padrão: 13,6:1 no claro, 5,0:1 no escuro.
      // print-color-adjust mantém o destaque ao imprimir
      className={cn(
        'rounded-sm bg-alerta-fundo px-0.5 text-conteudo [print-color-adjust:exact]',
        className
      )}
      {...props}
    />
  );
}

type MarkerTextProps = {
  children: string;
  /** Termo(s) a destacar. Vazio: mostra o texto sem destaque. */
  query: string | string[];
};

export function MarkerText({ children, query }: MarkerTextProps) {
  const termos = (Array.isArray(query) ? query : query.split(/\s+/))
    .map((t) => [...t].map(normalizar).join('').trim())
    .filter(Boolean);
  if (termos.length === 0) return children;

  // Texto normalizado com a mesma quantidade de letras do original, para os índices baterem
  const letras = [...children];
  const base = letras.map((c) => normalizar(c) || c);
  const texto = base.join('');
  const marcado = new Array<boolean>(letras.length).fill(false);

  for (const termo of termos) {
    // Índices de `texto` só equivalem aos de `letras` quando cada letra vira uma só
    if (base.some((c) => c.length !== 1)) break;
    let i = texto.indexOf(termo);
    while (i !== -1) {
      marcado.fill(true, i, i + termo.length);
      i = texto.indexOf(termo, i + termo.length);
    }
  }

  const partes: { texto: string; marca: boolean }[] = [];
  letras.forEach((c, i) => {
    const ultima = partes.at(-1);
    if (ultima && ultima.marca === marcado[i]) ultima.texto += c;
    else partes.push({ texto: c, marca: marcado[i] });
  });

  return partes.map((p, i) => (p.marca ? <Marker key={i}>{p.texto}</Marker> : p.texto));
}
