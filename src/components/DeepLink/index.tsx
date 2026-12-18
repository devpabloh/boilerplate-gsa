import { useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, Share2 } from 'lucide-react';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icons';
import { abrirNoApp } from '@/utils/abrirNoApp';

type ShareLinkButtonProps = Omit<React.ComponentProps<typeof Button>, 'onClick' | 'children'> & {
  /** Padrão: a URL atual, com filtros e página (ver useUrlState). */
  url?: string;
  title?: string;
  children?: React.ReactNode;
};

/**
 * Compartilha o link da tela. No celular abre a folha de compartilhamento do sistema
 * (WhatsApp, e-mail...); onde não há, copia o link e avisa.
 */
export function ShareLinkButton({
  url,
  title,
  children = 'Compartilhar',
  ...props
}: ShareLinkButtonProps) {
  const [copiado, setCopiado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function compartilhar() {
    const link = url ?? window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ url: link, title: title ?? document.title });
        return;
      } catch (e) {
        // Fechar a folha de compartilhamento não é erro
        if ((e as DOMException).name === 'AbortError') return;
      }
    }
    await navigator.clipboard.writeText(link);
    setCopiado(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopiado(false), 2500);
  }

  return (
    <>
      <Button variant="outline" onClick={compartilhar} {...props}>
        <Icon icon={copiado ? Check : Share2} size="sm" />
        {copiado ? 'Link copiado' : children}
      </Button>
      <span role="status" className="sr-only">
        {copiado ? 'Link copiado para a área de transferência.' : ''}
      </span>
    </>
  );
}

type OpenInAppButtonProps = Omit<React.ComponentProps<typeof Button>, 'onClick'> & {
  /** Endereço no app: govpe://pedidos/123, ou o Universal Link https. */
  appUrl: string;
  /** Para onde ir se o app não abrir: loja ou versão web da mesma tela. */
  fallbackUrl: string;
};

/** Botão "Abrir no app". Mostre só no celular (ex.: className="sm:hidden"). */
export function OpenInAppButton({
  appUrl,
  fallbackUrl,
  children = 'Abrir no app',
  ...props
}: OpenInAppButtonProps) {
  return (
    <Button onClick={() => abrirNoApp(appUrl, fallbackUrl)} {...props}>
      <Icon icon={ExternalLink} size="sm" />
      {children}
    </Button>
  );
}
