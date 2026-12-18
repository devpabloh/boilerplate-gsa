export type LinkPreviewData = {
  url: string;
  title?: string;
  description?: string;
  image?: string;
  siteName?: string;
};

/**
 * Busca as meta tags Open Graph (og:title, og:image...) de uma URL.
 * Precisa ser feito no BACKEND: o navegador não lê o HTML de outro site (CORS).
 * O backend deve buscar a página, ler as <meta property="og:*"> e devolver este JSON.
 * Cuidado no backend: bloqueie IPs internos (SSRF) e limite tempo e tamanho da resposta.
 */
export async function buscarPreviewPadrao(
  url: string,
  sinal?: AbortSignal
): Promise<LinkPreviewData> {
  const resposta = await fetch(`/api/link-preview?url=${encodeURIComponent(url)}`, {
    signal: sinal
  });
  if (!resposta.ok) throw new Error(`Preview indisponível (${resposta.status})`);
  return resposta.json();
}

/** Só http e https: barra javascript:, data: e afins vindos do texto do usuário. */
export function urlSegura(texto: string): URL | null {
  try {
    const url = new URL(texto);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null;
  } catch {
    return null;
  }
}

/** Primeira URL http(s) de um texto, para gerar o preview de uma mensagem. */
export function primeiraUrl(texto: string) {
  return texto.match(/https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)]/)?.[0] ?? null;
}
