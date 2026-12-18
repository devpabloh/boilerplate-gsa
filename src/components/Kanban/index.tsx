import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, GripVertical, Move } from 'lucide-react';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/DropdownMenu';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';
import { moverCartao, type KanbanCard } from './mover';

// Quadro de colunas com cartões. Move arrastando com o mouse ou pelo botão "Mover", que faz
// tudo por clique, toque e teclado (WCAG 2.5.7). O arrastar do navegador não funciona no toque.

export type KanbanColumn = {
  id: string;
  title: string;
  /** Máximo recomendado. Passar dele avisa, mas não impede. */
  limit?: number;
};

export type KanbanMove = { id: string; from: string; to: string; index: number };

type KanbanProps<T extends KanbanCard> = Omit<React.ComponentProps<'div'>, 'children'> & {
  /** Nome do quadro, como "Pedidos da semana". */
  label: string;
  columns: KanbanColumn[];
  cards: T[];
  /** Recebe a lista já na nova ordem e o movimento feito. Se salvar falhar, volte a anterior. */
  onCardsChange: (cards: T[], move: KanbanMove) => void;
  /** Conteúdo do cartão abaixo do título. */
  renderCard?: (card: T) => React.ReactNode;
};

type Alvo = { column: string; index: number };

export function Kanban<T extends KanbanCard>({
  label,
  columns,
  cards,
  onCardsChange,
  renderCard,
  className,
  ...props
}: KanbanProps<T>) {
  const quadroRef = useRef<HTMLDivElement>(null);
  const focarRef = useRef<string>(undefined);
  const [arrastado, setArrastado] = useState<string>();
  const [alvo, setAlvo] = useState<Alvo>();
  const [aviso, setAviso] = useState('');

  const daColuna = (id: string) => cards.filter((c) => c.column === id);

  // O cartão que muda de coluna é recriado e o foco se perderia: devolve ao botão dele
  useEffect(() => {
    const id = focarRef.current;
    if (!id) return;
    focarRef.current = undefined;
    quadroRef.current
      ?.querySelector<HTMLElement>(`[data-cartao="${CSS.escape(id)}"] button`)
      ?.focus();
  }, [cards]);

  const mover = (card: T, to: string, index: number) => {
    const coluna = columns.find((c) => c.id === to);
    const semEle = daColuna(to).filter((c) => c.id !== card.id);
    const mesmaPosicao = card.column === to && daColuna(to).indexOf(card) === index;
    if (!coluna || mesmaPosicao) return;

    onCardsChange(moverCartao(cards, card.id, to, index), {
      id: card.id,
      from: card.column,
      to,
      index
    });
    setAviso(
      `“${card.title}” está em ${coluna.title}, posição ${index + 1} de ${semEle.length + 1}.`
    );
  };

  const soltar = () => {
    setArrastado(undefined);
    setAlvo(undefined);
  };

  /** Em que posição o cartão cairia, pela altura do mouse em relação ao meio de cada um. */
  const sobrevoar = (e: React.DragEvent<HTMLElement>, column: string) => {
    if (!arrastado) return; // arquivo ou texto vindo de fora
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const outros = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>('[data-cartao]')
    ).filter((el) => el.dataset.cartao !== arrastado);
    const antes = outros.findIndex((el) => {
      const r = el.getBoundingClientRect();
      return e.clientY < r.top + r.height / 2;
    });
    const index = antes === -1 ? outros.length : antes;
    if (alvo?.column !== column || alvo.index !== index) setAlvo({ column, index });
  };

  const marca = <li aria-hidden="true" className="h-1 rounded-full bg-link" />;

  return (
    <div
      ref={quadroRef}
      role="group"
      aria-label={label}
      className={cn('relative', className)}
      {...props}
    >
      {/* No celular as colunas rolam de lado, e a ponta da próxima fica à vista. O `relative`
          segura os textos sr-only aqui dentro: sem ele, alargam a página */}
      <div className="scroll-area relative flex snap-x snap-proximity items-start gap-4 overflow-x-auto p-1 pb-3">
        {columns.map((coluna) => {
          const lista = daColuna(coluna.id);
          const passou = coluna.limit !== undefined && lista.length > coluna.limit;
          const sobre = alvo?.column === coluna.id;
          const idTitulo = `kanban-${label}-${coluna.id}`.replace(/\s+/g, '-');
          let posicao = -1; // conta os cartões sem o que está sendo arrastado

          return (
            <section
              key={coluna.id}
              aria-labelledby={idTitulo}
              onDragOver={(e) => sobrevoar(e, coluna.id)}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setAlvo(undefined);
              }}
              onDrop={(e) => {
                const card = cards.find((c) => c.id === arrastado);
                if (!card || !alvo) return;
                e.preventDefault();
                mover(card, alvo.column, alvo.index);
                soltar();
              }}
              className={cn(
                'flex w-[85%] shrink-0 snap-start flex-col gap-3 rounded-cartao bg-superficie-alt p-3 sm:w-72 lg:w-auto lg:min-w-64 lg:flex-1',
                sobre && 'outline-2 outline-link'
              )}
            >
              <div className="flex min-h-8 flex-wrap items-center justify-between gap-2 px-1">
                <Text as="h3" id={idTitulo} className="font-bold">
                  {coluna.title}
                </Text>
                <Badge variant={passou ? 'warning' : 'neutral'} className="px-2 tabular-nums">
                  {lista.length}
                  {coluna.limit !== undefined && ` de ${coluna.limit}`}
                  {passou && ', acima do limite'}
                  <span className="sr-only"> cartões</span>
                </Badge>
              </div>

              <ul className="flex min-h-16 flex-col gap-2">
                {lista.map((card, i) => {
                  const proprio = card.id === arrastado;
                  if (!proprio) posicao++;
                  return (
                    <Fragment key={card.id}>
                      {sobre && !proprio && alvo.index === posicao && marca}
                      <li
                        data-cartao={card.id}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.effectAllowed = 'move';
                          e.dataTransfer.setData('text/plain', card.title); // exigido pelo Firefox
                          setArrastado(card.id);
                        }}
                        onDragEnd={soltar}
                        className={cn(
                          'flex cursor-grab flex-col gap-2 rounded-campo border border-contorno bg-superficie p-3 active:cursor-grabbing',
                          proprio && 'opacity-50'
                        )}
                      >
                        <div className="flex items-start gap-1">
                          <Icon
                            icon={GripVertical}
                            size="sm"
                            className="mt-1 -ml-1 shrink-0 text-conteudo-sec pointer-coarse:hidden"
                          />
                          <Text
                            as="h4"
                            variant="apoio"
                            className="min-w-0 flex-1 font-bold break-words text-conteudo"
                          >
                            {card.title}
                          </Text>
                        </div>
                        {renderCard?.(card)}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="-mb-1 -ml-2 self-start">
                              <Icon icon={Move} size="sm" />
                              Mover<span className="sr-only"> {card.title}</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            // Quem cuida do foco depois de mover é o useEffect acima
                            onCloseAutoFocus={(e) => focarRef.current && e.preventDefault()}
                          >
                            <DropdownMenuLabel>Mover para</DropdownMenuLabel>
                            {columns
                              .filter((c) => c.id !== coluna.id)
                              .map((c) => (
                                <DropdownMenuItem
                                  key={c.id}
                                  onSelect={() => {
                                    focarRef.current = card.id;
                                    mover(card, c.id, daColuna(c.id).length);
                                  }}
                                >
                                  <Icon icon={ArrowRight} size="sm" />
                                  {c.title}
                                </DropdownMenuItem>
                              ))}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              disabled={i === 0}
                              onSelect={() => {
                                focarRef.current = card.id;
                                mover(card, coluna.id, i - 1);
                              }}
                            >
                              <Icon icon={ArrowUp} size="sm" />
                              Subir
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              disabled={i === lista.length - 1}
                              onSelect={() => {
                                focarRef.current = card.id;
                                mover(card, coluna.id, i + 1);
                              }}
                            >
                              <Icon icon={ArrowDown} size="sm" />
                              Descer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </li>
                    </Fragment>
                  );
                })}
                {sobre && alvo.index > posicao && marca}
                {lista.length === 0 && !sobre && (
                  <li className="flex min-h-16 items-center justify-center rounded-campo border border-dashed border-borda-campo text-apoio text-conteudo-sec">
                    Nenhum cartão
                  </li>
                )}
              </ul>
            </section>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        {aviso}
      </p>
    </div>
  );
}
