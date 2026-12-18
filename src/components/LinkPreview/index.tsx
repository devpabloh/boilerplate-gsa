import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Icon } from '@/components/Icons';
import { Skeleton } from '@/components/Skeleton';
import { cn } from '@/utils/cn';
import { buscarPreviewPadrao, urlSegura, type LinkPreviewData } from '@/utils/linkPreview';

type Buscador = (url: string, sinal?: AbortSignal) => Promise<LinkPreviewData>;

// Cache da sessão: o mesmo link em várias mensagens busca uma vez só
const cache = new Map<string, Promise<LinkPreviewData>>();

type LinkPreviewProps = {
  url: string;
  /** Troque pela chamada ao seu backend. Padrão: GET /api/link-preview?url=... */
  fetchPreview?: Buscador;
  /** Abre em nova aba (avisado ao leitor de tela). */
  newTab?: boolean;
  className?: string;
};

type Estado =
  { status: 'carregando' } | { status: 'pronto'; dados: LinkPreviewData } | { status: 'erro' };

export function LinkPreview({
  url,
  fetchPreview = buscarPreviewPadrao,
  newTab = true,
  className
}: LinkPreviewProps) {
  const segura = urlSegura(url);
  const [estado, setEstado] = useState<Estado>({ status: 'carregando' });
  const [urlAnterior, setUrlAnterior] = useState(url);

  if (url !== urlAnterior) {
    setUrlAnterior(url);
    setEstado({ status: 'carregando' });
  }

  const href = segura?.href;

  useEffect(() => {
    if (!href) return;
    let ativo = true;
    const chave = href;
    if (!cache.has(chave)) {
      const promessa = fetchPreview(chave);
      cache.set(chave, promessa);
      promessa.catch(() => cache.delete(chave)); // erro não fica no cache: tenta de novo depois
    }
    cache
      .get(chave)!
      .then((dados) => ativo && setEstado({ status: 'pronto', dados }))
      .catch(() => ativo && setEstado({ status: 'erro' }));
    return () => {
      ativo = false;
    };
  }, [href, fetchPreview]);

  // URL estranha (javascript:, texto solto): mostra como texto, sem link
  if (!segura) return <span className="break-all text-apoio text-conteudo-sec">{url}</span>;

  const alvo = newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const aviso = newTab && <span className="sr-only"> (abre em nova aba)</span>;

  if (estado.status === 'carregando') {
    return (
      <div
        aria-busy="true"
        className={cn(
          'flex w-full max-w-md overflow-hidden rounded-campo border border-contorno',
          className
        )}
      >
        <span className="sr-only">Carregando prévia de {segura.hostname}</span>
        <Skeleton className="h-24 w-24 shrink-0 rounded-none" />
        <div className="flex flex-1 flex-col gap-2 p-3">
          <Skeleton className="h-3 w-1/3" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-3 w-full" />
        </div>
      </div>
    );
  }

  if (estado.status === 'erro' || !estado.dados.title) {
    return (
      <a
        href={segura.href}
        {...alvo}
        className="inline-flex items-center gap-1 break-all text-link underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
      >
        {segura.href}
        {newTab && <Icon icon={ExternalLink} size="sm" />}
        {aviso}
      </a>
    );
  }

  const { title, description, image, siteName } = estado.dados;
  // Imagem: http(s) ou data:image (em <img> o navegador não executa script)
  const imagem = image && (image.startsWith('data:image/') ? image : urlSegura(image)?.href);

  return (
    // O cartão inteiro é o link; o nome dele é o título da página
    <a
      href={segura.href}
      {...alvo}
      className={cn(
        'group flex w-full max-w-md overflow-hidden rounded-campo border border-contorno bg-superficie text-conteudo transition-colors hover:border-link hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
        className
      )}
    >
      {imagem && (
        <img
          src={imagem}
          alt=""
          loading="lazy"
          className="w-24 shrink-0 bg-superficie-alt object-cover sm:w-28"
        />
      )}
      <span className="flex min-w-0 flex-col gap-1 p-3">
        <span className="flex items-center gap-1 text-legenda text-conteudo-sec">
          {siteName ?? segura.hostname.replace(/^www\./, '')}
          {newTab && <Icon icon={ExternalLink} size="sm" className="size-3" />}
        </span>
        <span className="line-clamp-2 text-apoio font-semibold group-hover:underline">{title}</span>
        {description && (
          <span className="line-clamp-2 text-legenda text-conteudo-sec">{description}</span>
        )}
        {aviso}
      </span>
    </a>
  );
}
