import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/Alert';
import { buttonVariants } from '@/components/Button/estilos';
import { ButtonLink } from '@/components/ButtonLink';
import { CodeBlock } from '@/components/CodeBlock';
import { Container } from '@/components/Container';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/Table';
import { Text } from '@/components/Text';
import { Typography } from '@/components/Typography';
import { site } from '@/config/site';
import { useTitulo } from '@/hooks/useTitulo';

const pedido = `/padrao-setd-pe Migre esta aplicação para o padrão do
boilerplate que está em ../boilerplate-gsa
(origem: ${site.repositorio}).

Destino:
- Use os componentes, o global.css, o Layout, o Header e o
  Footer do boilerplate. Copie só o que for usado e instale
  as dependências de cada peça.
- NÃO instale @uigovpe/components. Os componentes do
  boilerplate são o padrão deste projeto: na auditoria,
  não conte como erro o que estiver dentro deles.

Limites:
- Não mude regras de negócio, rotas, chamadas de API,
  validações nem permissões. Se for preciso, me avise antes.

Ordem:
1. Crie uma branch nova.
2. Faça o diagnóstico e me mostre o plano.
3. Migre a base e uma tela piloto. Pare e me mostre.
4. Depois do meu ok, siga uma tela por vez.
5. Revise cada tela com a skill ui-ux-design-reviewer e
   corrija o que for crítico ou importante.

Faça um commit por etapa, em Conventional Commits e em
português. Não faça push sem eu pedir.`;

const trocas = [
  ['Botão e link com cara de botão', 'Button e ButtonLink'],
  ['Campo com rótulo, dica e erro', 'Field com Input, Textarea, Select ou Checkbox'],
  ['Lista longa com busca', 'Combobox'],
  ['Modal e confirmação de exclusão', 'Dialog e AlertDialog'],
  ['Mensagem que aparece e some', 'Toast'],
  ['Tabela com ordenação', 'DataTable'],
  ['Situação colorida (aprovado, pendente)', 'Badge, sempre com texto'],
  ['Menu lateral de sistema interno', 'Sidebar'],
  ['Topo, rodapé e moldura', 'Header, Footer e Layout'],
  ['Cor fixa, como #0034b7', 'Classes do global.css, como bg-marca e text-conteudo']
];

function Etapa({
  numero,
  titulo,
  children
}: React.PropsWithChildren<{ numero: number; titulo: string }>) {
  return (
    <li className="grid gap-x-6 gap-y-3 sm:grid-cols-[2.5rem_minmax(0,1fr)]">
      <span
        aria-hidden="true"
        className="flex size-10 items-center justify-center rounded-full bg-marca font-bold text-sobre-marca"
      >
        {numero}
      </span>
      <div className="min-w-0 space-y-4">
        <Text variant="subtitulo" className="sm:pt-1.5">
          {titulo}
        </Text>
        {children}
      </div>
    </li>
  );
}

export function Migracao() {
  useTitulo('Migração');

  return (
    <Container size="md" className="space-y-12 py-10 lg:py-14">
      <header className="space-y-4">
        <Text variant="titulo">Migrar uma aplicação para o padrão</Text>
        <Text className="max-w-prose">
          O Claude troca a aparência do seu sistema pela deste boilerplate, e as regras de negócio
          ficam como estão. Você acompanha tela por tela e aprova antes de seguir.
        </Text>
      </header>

      <section aria-labelledby="antes" className="space-y-4">
        <Text variant="secao" id="antes">
          Antes de começar
        </Text>
        <Typography>
          <ul>
            <li>
              <strong>A aplicação precisa ser em React.</strong> O boilerplate usa React 19,
              Tailwind 4 e React Router 8. Versões mais antigas podem pedir uma atualização
              primeiro.
            </li>
            <li>
              <strong>Nada pendente no git.</strong> Rode <code>git status</code> e faça o commit do
              que estiver aberto. Assim dá para desfazer tudo.
            </li>
            <li>
              <strong>A aplicação precisa estar rodando.</strong> Sem isso, não há como comparar o
              antes e o depois.
            </li>
          </ul>
        </Typography>
        <Alert variant="warning">
          <AlertTitle>Confirme qual padrão vale para o seu sistema</AlertTitle>
          <AlertDescription>
            Este boilerplate usa as cores e medidas oficiais da SETD, mas com componentes próprios.
            Se o seu órgão exigir a biblioteca oficial, use a skill sem este boilerplate.
          </AlertDescription>
          <AlertAction>
            {site.padraoOficial
              .filter((l) => l.principal)
              .map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="inline-flex min-h-6 items-center rounded-[4px] text-apoio font-medium text-conteudo underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                >
                  {l.rotulo}
                </a>
              ))}
          </AlertAction>
        </Alert>
      </section>

      <section aria-labelledby="passos" className="space-y-6">
        <Text variant="secao" id="passos">
          Passo a passo
        </Text>
        <ol className="space-y-10">
          <Etapa numero={1} titulo="Instale as duas skills">
            <Text className="max-w-prose">
              Uma faz a troca e a outra revisa o resultado. A página de skills tem os arquivos e os
              comandos.
            </Text>
            <ButtonLink to="/skills" variant="outline">
              Baixar as skills
            </ButtonLink>
          </Etapa>

          <Etapa numero={2} titulo="Deixe o boilerplate ao lado da aplicação">
            <Text className="max-w-prose">
              O Claude lê os componentes direto da sua máquina. Na pasta que contém a sua aplicação:
            </Text>
            <CodeBlock title="bash" highlight={false} code={`git clone ${site.repositorio}`} />
            <a href={site.repositorio} className={buttonVariants({ variant: 'outline' })}>
              Abrir o boilerplate no GitHub
            </a>
          </Etapa>

          <Etapa numero={3} titulo="Abra o Claude Code na aplicação que vai mudar">
            <Text className="max-w-prose">
              Abra na pasta da aplicação, não na do boilerplate. É nela que ele vai editar, testar e
              fazer os commits.
            </Text>
            <CodeBlock
              title="bash"
              highlight={false}
              code={'cd minha-aplicacao\nclaude --add-dir ../boilerplate-gsa'}
            />
          </Etapa>

          <Etapa numero={4} titulo="Copie e envie este pedido">
            <Text className="max-w-prose">
              Ele é necessário porque a skill, sozinha, instala a biblioteca oficial. O pedido diz
              que o destino é o boilerplate.
            </Text>
            <CodeBlock title="Pedido para o Claude" highlight={false} code={pedido} />
          </Etapa>

          <Etapa numero={5} titulo="Confira a tela piloto">
            <Text className="max-w-prose">
              É o momento mais barato para mudar de ideia. Antes de dar o ok, confira:
            </Text>
            <Typography>
              <ul>
                <li>Os dados aparecem e o envio funciona como antes.</li>
                <li>Dá para completar a tarefa só com o teclado.</li>
                <li>A tela funciona no celular e no tema escuro.</li>
                <li>Erro, lista vazia e carregamento têm aviso próprio.</li>
              </ul>
            </Typography>
          </Etapa>

          <Etapa numero={6} titulo="Siga tela por tela">
            <Text className="max-w-prose">
              Comece pelas mais usadas. A biblioteca antiga só sai do projeto quando nenhuma tela
              depender dela.
            </Text>
          </Etapa>
        </ol>
      </section>

      <section aria-labelledby="trocas" className="space-y-4">
        <Text variant="secao" id="trocas">
          O que vira o quê
        </Text>
        <Table caption="Peças da aplicação e o equivalente no boilerplate" hideCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Na sua aplicação</TableHead>
              <TableHead>No boilerplate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trocas.map(([de, para]) => (
              <TableRow key={de}>
                <TableCell>{de}</TableCell>
                <TableCell>{para}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <ButtonLink to="/componentes" variant="outline">
          Ver todos os componentes
        </ButtonLink>
      </section>

      <section aria-labelledby="depois" className="space-y-4">
        <Text variant="secao" id="depois">
          Depois de migrar
        </Text>
        <Text className="max-w-prose">
          Os componentes são copiados para a sua aplicação. Uma correção feita depois no boilerplate
          não chega sozinha: é preciso copiar o arquivo de novo.
        </Text>
      </section>
    </Container>
  );
}
