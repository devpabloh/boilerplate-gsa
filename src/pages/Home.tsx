import { Accessibility, Component, GitCommitHorizontal, SunMoon } from 'lucide-react';
import { Badge } from '@/components/Badge';
import { buttonVariants } from '@/components/Button/estilos';
import { ButtonLink } from '@/components/ButtonLink';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { CodeBlock } from '@/components/CodeBlock';
import { Container } from '@/components/Container';
import { Icon } from '@/components/Icons';
import { Text } from '@/components/Text';
import { Trace, TraceItem } from '@/components/Trace';
import { site } from '@/config/site';
import { useTitulo } from '@/hooks/useTitulo';

const recursos = [
  {
    icone: Component,
    titulo: 'Componentes prontos',
    texto: 'Formulários, tabelas, menus, gráficos e avisos com as cores e medidas da SETD.'
  },
  {
    icone: Accessibility,
    titulo: 'Acessibilidade de base',
    texto:
      'Feitos para a WCAG 2.2 AA: contraste medido, uso por teclado e nomes para leitor de tela.'
  },
  {
    icone: SunMoon,
    titulo: 'Tema claro e escuro',
    texto: 'A pessoa escolhe o tema e o tamanho da fonte na barra do topo, e a escolha fica salva.'
  },
  {
    icone: GitCommitHorizontal,
    titulo: 'Código padronizado',
    texto: 'Prettier, ESLint e Husky conferem o código e a mensagem de cada commit.'
  }
];

const passos = [
  {
    titulo: 'Instale e rode',
    texto: 'Baixe o projeto do GitHub e abra no navegador o endereço que aparecer.',
    arquivo: 'bash',
    codigo: `git clone ${site.repositorio}\ncd boilerplate-gsa\nnpm install\nnpm run dev`
  },
  {
    titulo: 'Dê nome ao sistema',
    texto: 'Nome, descrição e itens do menu ficam num arquivo só.',
    arquivo: 'src/config/site.ts',
    codigo: "nome: 'Nome do sistema',\ndescricao: 'O que ele faz, em uma frase.',"
  },
  {
    titulo: 'Crie a primeira página',
    texto: 'Faça o arquivo em src/pages e registre a rota dentro do Layout.',
    arquivo: 'src/App.tsx',
    codigo: '<Route\n  path="/projetos"\n  element={<Projetos />}\n/>'
  }
];

export function Home() {
  useTitulo();

  return (
    <>
      <section className="bg-marca-suave">
        <Container className="grid items-center gap-10 py-12 lg:grid-cols-[3fr_2fr] lg:py-20">
          <div className="space-y-6">
            <Text variant="titulo" className="text-balance lg:text-[2.75rem]">
              Comece seu sistema com o padrão do Governo de Pernambuco
            </Text>
            <Text className="max-w-prose">
              Uma base em React com componentes, cores e regras de código já resolvidos, para a
              equipe cuidar do que só o seu sistema faz.
            </Text>
            <div className="flex flex-wrap gap-4">
              <ButtonLink to="/componentes" size="lg">
                Ver componentes
              </ButtonLink>
              {/* Âncora na mesma página: <a> comum, com a mesma aparência */}
              <a
                href="#como-comecar"
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                Como começar
              </a>
            </div>
          </div>

          <Card elevation="low" className="gap-5 p-6">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle>Pedido de máquina virtual</CardTitle>
                <Badge>Exemplo</Badge>
              </div>
              <CardDescription>Um cartão montado só com peças do boilerplate.</CardDescription>
            </CardHeader>
            <CardContent>
              <Trace aria-label="Andamento do pedido de exemplo">
                <TraceItem status="done" title="Pedido enviado" />
                <TraceItem status="current" title="Em análise pela equipe" />
                <TraceItem status="pending" title="Máquina entregue" />
              </Trace>
            </CardContent>
          </Card>
        </Container>
      </section>

      <Container as="section" aria-labelledby="recursos" className="py-12 lg:py-16">
        <Text variant="secao" id="recursos" className="mb-6">
          O que já vem pronto
        </Text>
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {recursos.map((r) => (
            <li key={r.titulo} className="space-y-2">
              <Icon icon={r.icone} size="lg" className="text-link" />
              <Text variant="corpo" as="h3" className="font-bold">
                {r.titulo}
              </Text>
              <Text variant="apoio">{r.texto}</Text>
            </li>
          ))}
        </ul>
      </Container>

      <section
        id="como-comecar"
        aria-labelledby="como-comecar-titulo"
        className="border-t border-contorno"
      >
        <Container className="py-12 lg:py-16">
          <Text variant="secao" id="como-comecar-titulo" className="mb-6">
            Como começar
          </Text>
          <ol className="grid gap-8 lg:grid-cols-3">
            {passos.map((p, i) => (
              // subgrid: título, texto e código alinham entre as três colunas
              <li
                key={p.titulo}
                className="grid min-w-0 content-start gap-3 lg:row-span-3 lg:grid-rows-subgrid"
              >
                <Text variant="corpo" as="h3" className="font-bold">
                  {i + 1}. {p.titulo}
                </Text>
                <Text variant="apoio">{p.texto}</Text>
                <CodeBlock title={p.arquivo} code={p.codigo} highlight={p.arquivo !== 'bash'} />
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="padrao-oficial" className="border-t border-contorno">
        <Container className="py-12 lg:py-16">
          <div className="mb-6 max-w-prose space-y-2">
            <Text variant="secao" id="padrao-oficial">
              Padrão oficial da SETD
            </Text>
            <Text>
              Este boilerplate segue as cores e medidas do Padrão Digital de Pernambuco, com
              componentes próprios. Na dúvida, vale o que está nas fontes oficiais.
            </Text>
          </div>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {site.padraoOficial.map((l) => (
              <li key={l.href} className="space-y-1">
                <a
                  href={l.href}
                  className="inline-flex min-h-6 items-center rounded-[4px] font-bold text-link underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                >
                  {l.rotulo}
                </a>
                <Text variant="apoio">{l.texto}</Text>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="ja-tem" className="bg-superficie-alt">
        <Container className="flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-prose space-y-2">
            <Text variant="secao" id="ja-tem">
              Já tem uma aplicação pronta?
            </Text>
            <Text>
              Dá para trazê-la para este padrão aos poucos, tela por tela, com a ajuda das skills do
              Claude.
            </Text>
          </div>
          <div className="flex flex-wrap gap-4">
            <ButtonLink to="/migracao">Migrar aplicação</ButtonLink>
            <ButtonLink to="/skills" variant="outline">
              Conhecer as skills
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
