import { cn } from '@/utils/cn';

/**
 * Texto corrido que já chega como HTML: notícia do CMS, markdown convertido, termos de uso.
 * Estiliza as tags por dentro (h2, p, ul, table...). Em telas montadas à mão, use <Text>.
 *
 * Segurança: HTML de fora precisa ser limpo antes (ex.: DOMPurify). Este componente
 * não faz isso, e usar dangerouslySetInnerHTML sem limpar abre a porta para XSS.
 *
 * Tabela larga: envolva em <ScrollArea> para rolar só ela, não a página.
 */
export function Typography({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('prosa', className)} {...props} />;
}
