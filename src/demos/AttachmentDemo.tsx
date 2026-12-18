import { useEffect, useState } from 'react';
import { Download, FileCode, FileText, RotateCw, X } from 'lucide-react';
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentIcon,
  AttachmentMedia,
  AttachmentTitle
} from '@/components/Attachment';
import { Text } from '@/components/Text';

const foto = (cor: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><rect width="160" height="120" fill="${cor}"/><circle cx="120" cy="34" r="14" fill="#ffdf75"/><path d="M0 120 60 55l35 35 20-18 45 48z" fill="#e6f3ff"/></svg>`
  );

type Arquivo = {
  id: number;
  nome: string;
  tamanho: string;
  tipo: 'imagem' | 'codigo' | 'pdf';
  cor?: string;
};

const iniciais: Arquivo[] = [
  { id: 1, nome: 'fachada-sede.png', tamanho: '1,2 MB', tipo: 'imagem', cor: '#0034b7' },
  { id: 2, nome: 'planta-baixa.png', tamanho: '860 KB', tipo: 'imagem', cor: '#2b6418' },
  { id: 3, nome: 'vite.config.ts', tamanho: '1 KB', tipo: 'codigo' }
];

export function AttachmentDemo() {
  const [arquivos, setArquivos] = useState(iniciais);
  const [progresso, setProgresso] = useState(0);

  // Simula o envio da segunda imagem
  useEffect(() => {
    if (progresso >= 100) return;
    const t = setTimeout(() => setProgresso((p) => Math.min(100, p + 10)), 400);
    return () => clearTimeout(t);
  }, [progresso]);

  const remover = (id: number) => setArquivos((a) => a.filter((x) => x.id !== id));

  return (
    <div className="space-y-6">
      <AttachmentGroup aria-label="Arquivos anexados">
        {arquivos.map((a) => {
          const enviando = a.id === 2 && progresso < 100;
          return (
            <Attachment
              key={a.id}
              orientation="vertical"
              state={enviando ? 'uploading' : 'idle'}
              progress={enviando ? progresso : undefined}
            >
              <AttachmentMedia variant={a.tipo === 'imagem' ? 'image' : 'icon'}>
                {a.tipo === 'imagem' ? (
                  <img src={foto(a.cor!)} alt="" />
                ) : (
                  <AttachmentIcon icon={FileCode} />
                )}
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{a.nome}</AttachmentTitle>
                <AttachmentDescription>
                  {enviando ? `Enviando… ${progresso}%` : a.tamanho}
                </AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction
                  icon={X}
                  aria-label={`Remover ${a.nome}`}
                  onClick={() => remover(a.id)}
                />
              </AttachmentActions>
            </Attachment>
          );
        })}
      </AttachmentGroup>

      <div className="space-y-3">
        <Text variant="apoio">Horizontal, em lista:</Text>
        <AttachmentGroup aria-label="Documentos" className="flex-col">
          <Attachment>
            <AttachmentMedia>
              <AttachmentIcon icon={FileText} />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>termo-de-abertura-do-projeto-portal-do-servidor.pdf</AttachmentTitle>
              <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                icon={Download}
                aria-label="Baixar termo-de-abertura-do-projeto-portal-do-servidor.pdf"
              />
            </AttachmentActions>
          </Attachment>
          <Attachment state="error">
            <AttachmentMedia>
              <AttachmentIcon icon={FileText} />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>orcamento-2027.xlsx</AttachmentTitle>
              <AttachmentDescription>Arquivo maior que 10 MB.</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                icon={RotateCw}
                aria-label="Tentar enviar orcamento-2027.xlsx de novo"
              />
              <AttachmentAction icon={X} aria-label="Remover orcamento-2027.xlsx" />
            </AttachmentActions>
          </Attachment>
        </AttachmentGroup>
      </div>
    </div>
  );
}
