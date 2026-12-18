import { LinkPreview } from '@/components/LinkPreview';
import { Message } from '@/components/Message';
import { primeiraUrl, type LinkPreviewData } from '@/utils/linkPreview';

// No projeto real, use o padrão (GET /api/link-preview) ou passe a chamada do seu backend.
// Aqui, um backend de mentira, com atraso, para mostrar o carregamento.
const falsos: Record<string, Omit<LinkPreviewData, 'url'>> = {
  'https://www.pe.gov.br/': {
    siteName: 'Governo de Pernambuco',
    title: 'Portal do Governo de Pernambuco',
    description: 'Serviços, notícias e informações do Governo do Estado de Pernambuco.',
    image:
      'data:image/svg+xml,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#0034b7"/><text x="50" y="62" font-size="34" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="bold">PE</text></svg>'
      )
  }
};

async function backendFalso(url: string): Promise<LinkPreviewData> {
  await new Promise((ok) => setTimeout(ok, 1200));
  const dados = falsos[url];
  if (!dados) throw new Error('sem preview');
  return { url, ...dados };
}

const mensagem = 'Os prazos novos estão no portal: https://www.pe.gov.br/ — confere lá.';

export function LinkPreviewDemo() {
  const link = primeiraUrl(mensagem);

  return (
    <div className="max-w-xl space-y-6">
      <Message author="Carlos Eduardo dos Santos" from="them" time={new Date()}>
        <div className="flex flex-col gap-2">
          {mensagem}
          {link && <LinkPreview url={link} fetchPreview={backendFalso} />}
        </div>
      </Message>
      <div className="space-y-2">
        <p className="text-apoio text-conteudo-sec">Sem prévia disponível, vira link simples:</p>
        <LinkPreview url="https://exemplo.gov.br/documento" fetchPreview={backendFalso} />
      </div>
    </div>
  );
}
