import { useEffect, useId, useRef, useState } from 'react';
import { CircleAlert, CircleCheck } from 'lucide-react';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';

type Base = { id: string; title: string; description?: string; required?: boolean };

export type Question =
  | (Base & { type: 'single'; options: string[] })
  | (Base & { type: 'multiple'; options: string[] })
  | (Base & { type: 'text'; placeholder?: string; maxLength?: number })
  | (Base & { type: 'scale'; min?: number; max?: number; labels?: [string, string] });

export type Answers = Record<string, string | string[]>;

type QuestionnaireProps = {
  title: string;
  questions: Question[];
  onSubmit: (answers: Answers) => void | Promise<void>;
  submitLabel?: string;
  className?: string;
};

const vazia = (r: Answers[string] | undefined) =>
  r === undefined || (Array.isArray(r) ? r.length === 0 : r.trim() === '');

const opcaoBase =
  'flex min-h-12 cursor-pointer items-center gap-3 rounded-campo border border-borda-campo px-4 py-2 text-corpo transition-colors hover:border-conteudo has-checked:border-link has-checked:bg-marca-suave has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foco';

/**
 * Questionário de uma pergunta por vez, com revisão no fim. O foco vai para o título de cada
 * pergunta ao avançar, e o progresso fica escrito ("Pergunta 2 de 5"), não só na barra.
 */
export function Questionnaire({
  title,
  questions,
  onSubmit,
  submitLabel = 'Enviar respostas',
  className
}: QuestionnaireProps) {
  const id = useId();
  const [passo, setPasso] = useState(0); // questions.length = revisão; +1 = enviado
  const [respostas, setRespostas] = useState<Answers>({});
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const passoAnterior = useRef(passo);

  // A cada passo, o foco vai para o título novo (menos ao montar, para não pular a página)
  useEffect(() => {
    if (passoAnterior.current === passo) return;
    passoAnterior.current = passo;
    titulo.current?.focus();
  }, [passo]);

  const total = questions.length;
  const revisao = passo === total;
  const enviado = passo > total;
  const pergunta = questions[passo] as Question | undefined;
  const resposta = pergunta ? respostas[pergunta.id] : undefined;

  function responder(valor: string | string[]) {
    if (!pergunta) return;
    setRespostas((r) => ({ ...r, [pergunta.id]: valor }));
    setErro('');
  }

  function avancar(e: React.FormEvent) {
    e.preventDefault();
    if (pergunta?.required && vazia(resposta)) {
      setErro('Responda esta pergunta para continuar.');
      return;
    }
    setPasso((p) => p + 1);
  }

  async function enviar() {
    setEnviando(true);
    try {
      await onSubmit(respostas);
      setPasso(total + 1);
    } finally {
      setEnviando(false);
    }
  }

  const progresso = Math.min(passo, total) / total;
  const tituloClasse = 'outline-none';

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      className={cn('flex max-w-xl flex-col gap-6', className)}
    >
      <div className="flex flex-col gap-2">
        <Text as="h3" variant="subtitulo" id={`${id}-titulo`}>
          {title}
        </Text>
        {!enviado && (
          <>
            <p className="text-apoio text-conteudo-sec">
              {revisao ? 'Revise as respostas' : `Pergunta ${passo + 1} de ${total}`}
            </p>
            <div
              aria-hidden="true"
              className="h-1.5 overflow-hidden rounded-full bg-superficie-alt"
            >
              <div
                className="h-full rounded-full bg-link transition-[width] motion-reduce:transition-none"
                style={{ width: `${progresso * 100}%` }}
              />
            </div>
          </>
        )}
      </div>

      {pergunta && (
        <form onSubmit={avancar} noValidate className="flex flex-col gap-6">
          <fieldset
            aria-describedby={
              [pergunta.description && `${id}-desc`, erro && `${id}-erro`]
                .filter(Boolean)
                .join(' ') || undefined
            }
            aria-invalid={erro ? true : undefined}
            className="flex flex-col gap-3"
          >
            <legend className="contents">
              <h4
                ref={titulo}
                tabIndex={-1}
                className={cn('text-corpo font-semibold text-conteudo', tituloClasse)}
              >
                {pergunta.title}
                {pergunta.required ? (
                  <span aria-hidden="true" className="text-erro">
                    {' '}
                    *
                  </span>
                ) : (
                  <span className="font-normal text-conteudo-sec"> (opcional)</span>
                )}
              </h4>
            </legend>
            {pergunta.description && (
              <p id={`${id}-desc`} className="text-apoio text-conteudo-sec">
                {pergunta.description}
              </p>
            )}

            {(pergunta.type === 'single' || pergunta.type === 'multiple') &&
              pergunta.options.map((op) => {
                const multipla = pergunta.type === 'multiple';
                const marcada = multipla
                  ? ((resposta as string[] | undefined) ?? []).includes(op)
                  : resposta === op;
                return (
                  <label key={op} className={opcaoBase}>
                    <input
                      type={multipla ? 'checkbox' : 'radio'}
                      name={pergunta.id}
                      value={op}
                      checked={marcada}
                      onChange={(e) => {
                        if (!multipla) return responder(op);
                        const atuais = (resposta as string[] | undefined) ?? [];
                        responder(
                          e.target.checked ? [...atuais, op] : atuais.filter((x) => x !== op)
                        );
                      }}
                      className="size-5 shrink-0 cursor-pointer accent-(--color-text-link) focus-visible:outline-none"
                    />
                    {op}
                  </label>
                );
              })}

            {pergunta.type === 'text' && (
              <>
                <label htmlFor={`${id}-texto`} className="sr-only">
                  {pergunta.title}
                </label>
                <textarea
                  id={`${id}-texto`}
                  rows={4}
                  value={(resposta as string | undefined) ?? ''}
                  onChange={(e) => responder(e.target.value)}
                  placeholder={pergunta.placeholder}
                  maxLength={pergunta.maxLength}
                  className="rounded-campo border border-borda-campo bg-superficie px-3 py-2 text-corpo text-conteudo placeholder:text-placeholder hover:border-conteudo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco aria-invalid:border-erro"
                  aria-invalid={erro ? true : undefined}
                />
                {pergunta.maxLength && (
                  <p className="text-right text-legenda text-conteudo-sec">
                    {((resposta as string | undefined) ?? '').length} de {pergunta.maxLength}{' '}
                    caracteres
                  </p>
                )}
              </>
            )}

            {pergunta.type === 'scale' && (
              <div className="flex flex-col gap-2">
                <div className="flex gap-2">
                  {Array.from({ length: (pergunta.max ?? 5) - (pergunta.min ?? 1) + 1 }, (_, i) =>
                    String((pergunta.min ?? 1) + i)
                  ).map((n) => (
                    <label
                      key={n}
                      className={cn(
                        opcaoBase,
                        'size-12 justify-center px-0 tabular-nums has-checked:bg-marca has-checked:text-sobre-marca'
                      )}
                    >
                      <input
                        type="radio"
                        name={pergunta.id}
                        value={n}
                        checked={resposta === n}
                        onChange={() => responder(n)}
                        className="sr-only"
                      />
                      {n}
                    </label>
                  ))}
                </div>
                {pergunta.labels && (
                  <div
                    className="flex justify-between text-legenda text-conteudo-sec"
                    style={{
                      maxWidth: `${((pergunta.max ?? 5) - (pergunta.min ?? 1) + 1) * 3.5 - 0.5}rem`
                    }}
                  >
                    <span>
                      {pergunta.min ?? 1} = {pergunta.labels[0]}
                    </span>
                    <span>
                      {pergunta.max ?? 5} = {pergunta.labels[1]}
                    </span>
                  </div>
                )}
              </div>
            )}
          </fieldset>

          {erro && (
            <p
              id={`${id}-erro`}
              role="alert"
              className="flex items-center gap-1 text-apoio text-erro"
            >
              <Icon icon={CircleAlert} size="sm" />
              {erro}
            </p>
          )}

          <div className="flex justify-between gap-3">
            <Button
              variant="ghost"
              onClick={() => {
                setErro('');
                setPasso((p) => p - 1);
              }}
              disabled={passo === 0}
            >
              Voltar
            </Button>
            <Button type="submit">{passo === total - 1 ? 'Revisar' : 'Próxima'}</Button>
          </div>
        </form>
      )}

      {revisao && (
        <div className="flex flex-col gap-6">
          <h4 ref={titulo} tabIndex={-1} className={cn('text-corpo font-semibold', tituloClasse)}>
            Confira antes de enviar
          </h4>
          <dl className="flex flex-col divide-y divide-contorno rounded-campo border border-contorno">
            {questions.map((q, i) => {
              const r = respostas[q.id];
              return (
                <div key={q.id} className="flex items-start justify-between gap-4 p-4">
                  <div className="flex min-w-0 flex-col gap-1">
                    <dt className="text-apoio text-conteudo-sec">{q.title}</dt>
                    <dd className="text-corpo break-words text-conteudo">
                      {vazia(r) ? 'Sem resposta' : Array.isArray(r) ? r.join(', ') : r}
                    </dd>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setPasso(i)}
                    aria-label={`Alterar: ${q.title}`}
                  >
                    Alterar
                  </Button>
                </div>
              );
            })}
          </dl>
          <div className="flex justify-between gap-3">
            <Button variant="ghost" onClick={() => setPasso(total - 1)}>
              Voltar
            </Button>
            <Button onClick={enviar} loading={enviando}>
              {submitLabel}
            </Button>
          </div>
        </div>
      )}

      {enviado && (
        <div className="flex flex-col items-start gap-3">
          <h4
            ref={titulo}
            tabIndex={-1}
            className={cn('flex items-center gap-2 text-corpo font-semibold', tituloClasse)}
          >
            <Icon icon={CircleCheck} className="text-sucesso dark:text-conteudo" />
            Respostas enviadas. Obrigado!
          </h4>
        </div>
      )}
    </section>
  );
}
