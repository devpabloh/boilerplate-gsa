import { Check, Download, X } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/Alert';
import { buttonVariants } from '@/components/Button/estilos';
import { ButtonLink } from '@/components/ButtonLink';
import { Card, CardContent, CardFooter } from '@/components/Card';
import { CodeBlock } from '@/components/CodeBlock';
import { Container } from '@/components/Container';
import { Icon } from '@/components/Icons';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/Table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/Tabs';
import { Text } from '@/components/Text';
import { Typography } from '@/components/Typography';
import { useTitulo } from '@/hooks/useTitulo';

// Os ZIPs ficam em public/downloads. Ao atualizar uma skill, gere o ZIP de novo com a pasta
// dela na raiz (padrao-setd-pe/SKILL.md) e confira o tamanho aqui.
const skills = [
  {
    nome: 'padrao-setd-pe',
    titulo: 'Padrão SETD de Pernambuco',
    resumo:
      'Leva uma aplicação React para o Padrão Digital de Pernambuco, ou começa uma nova já dentro dele. Troca componentes, cores e layout sem mexer nas regras do sistema.',
    use: [
      'Migrar um sistema que usa outra biblioteca visual',
      'Criar telas novas com as cores e medidas da SETD',
      'Saber o que está fora do padrão, sem alterar nada'
    ],
    naoUse: [
      'Opinar sobre a usabilidade de uma tela: use a outra skill',
      'Sistemas que não são em React: só as cores e medidas servem'
    ],
    exemplos:
      '/padrao-setd-pe Só audite esta aplicação e liste o que\nestá fora do padrão. Não altere nada.\n\n/padrao-setd-pe Migre a tela de login para o padrão.',
    entrega:
      'O código alterado e um relatório: erros antes e depois, o que foi trocado, exceções e pendências.',
    conteudo:
      'Instruções, guias de componentes e cores, estilos prontos e dois scripts em Node, que só leem arquivos do projeto.',
    tamanho: '30 KB'
  },
  {
    nome: 'ui-ux-design-reviewer',
    titulo: 'Revisão de UI/UX',
    resumo:
      'Revisa telas, protótipos e código quanto a usabilidade e acessibilidade. Aponta poucos problemas, em ordem de gravidade, cada um com a correção.',
    use: [
      'Revisar uma tela antes de publicar',
      'Comparar duas opções de layout ou de fluxo',
      'Conferir acessibilidade: contraste, teclado e leitor de tela'
    ],
    naoUse: [
      'Trocar a biblioteca visual do sistema: use a outra skill',
      'Substituir teste com usuários: a revisão levanta hipóteses'
    ],
    exemplos:
      '/ui-ux-design-reviewer Revise a tela de cadastro em\nsrc/pages/Cadastro.tsx e corrija os problemas críticos.\n\n/ui-ux-design-reviewer Compare as duas telas em anexo.',
    entrega:
      'Resumo, problemas separados em crítico, importante e melhoria, e as três correções que mais valem a pena.',
    conteudo: 'Um arquivo de instruções. Não tem scripts.',
    tamanho: '11 KB'
  }
];

function Lista({ titulo, itens, sim }: { titulo: string; itens: string[]; sim: boolean }) {
  return (
    <div className="space-y-2">
      <Text as="h4" className="font-bold">
        {titulo}
      </Text>
      <ul className="space-y-2">
        {itens.map((item) => (
          <li key={item} className="flex gap-2 text-apoio text-conteudo">
            <Icon
              icon={sim ? Check : X}
              size="sm"
              className={sim ? 'mt-0.5 shrink-0 text-sucesso' : 'mt-0.5 shrink-0 text-conteudo-sec'}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  useTitulo('Skills');

  return (
    <Container className="space-y-12 py-10 lg:py-14">
      <header className="max-w-prose space-y-4">
        <Text variant="titulo">Skills do Claude</Text>
        <Text>
          Uma skill é uma pasta com instruções que ensina o Claude a fazer um tipo de trabalho do
          jeito certo. Você instala uma vez e chama pelo nome quando precisar.
        </Text>
      </header>

      <section aria-labelledby="qual-usar" className="space-y-4">
        <Text variant="secao" id="qual-usar">
          Qual usar
        </Text>
        <Table caption="Escolha da skill pelo que você quer fazer" hideCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Você quer</TableHead>
              <TableHead>Use</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Deixar o sistema com a cara e os componentes do padrão</TableCell>
              <TableCell>Padrão SETD de Pernambuco</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Saber se uma tela é fácil de usar e acessível</TableCell>
              <TableCell>Revisão de UI/UX</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Migrar um sistema inteiro para este boilerplate</TableCell>
              <TableCell>As duas: primeiro a do padrão, depois a revisão</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>

      <section aria-labelledby="as-skills" className="space-y-6">
        <Text variant="secao" id="as-skills">
          As skills
        </Text>
        {skills.map((s) => (
          <Card key={s.nome} id={s.nome} className="p-6 lg:p-8">
            <div className="max-w-prose space-y-2">
              <Text variant="subtitulo">{s.titulo}</Text>
              <Text>{s.resumo}</Text>
            </div>
            <CardContent className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                <Lista titulo="Quando usar" itens={s.use} sim />
                <Lista titulo="Quando não usar" itens={s.naoUse} sim={false} />
              </div>
              <div className="min-w-0 space-y-6">
                <div className="space-y-2">
                  <Text as="h4" className="font-bold">
                    Como chamar
                  </Text>
                  <CodeBlock title="Exemplos" code={s.exemplos} highlight={false} />
                </div>
                <div className="space-y-2">
                  <Text as="h4" className="font-bold">
                    O que você recebe
                  </Text>
                  <Text variant="apoio">{s.entrega}</Text>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-contorno pt-6">
              <a
                href={`/downloads/${s.nome}.zip`}
                download
                className={buttonVariants({ variant: 'primary' })}
              >
                <Icon icon={Download} size="sm" />
                Baixar ZIP ({s.tamanho})<span className="sr-only">: {s.titulo}</span>
              </a>
              <Text variant="apoio" className="max-w-prose">
                {s.conteudo}
              </Text>
            </CardFooter>
          </Card>
        ))}
      </section>

      <section id="instalar" aria-labelledby="instalar-titulo" className="space-y-4">
        <Text variant="secao" id="instalar-titulo">
          Como instalar
        </Text>
        <Tabs defaultValue="pessoal">
          <TabsList aria-label="Onde instalar">
            <TabsTrigger value="pessoal">Só para mim</TabsTrigger>
            <TabsTrigger value="projeto">Para a equipe</TabsTrigger>
            <TabsTrigger value="site">No site do Claude</TabsTrigger>
          </TabsList>
          <TabsContent value="pessoal" className="space-y-4">
            <Text className="max-w-prose">
              No Claude Code, a skill fica disponível em todos os seus projetos. No terminal (Linux,
              macOS ou WSL), depois de baixar os dois arquivos:
            </Text>
            <CodeBlock
              title="bash"
              highlight={false}
              code={
                'mkdir -p ~/.claude/skills\nunzip ~/Downloads/padrao-setd-pe.zip -d ~/.claude/skills\nunzip ~/Downloads/ui-ux-design-reviewer.zip -d ~/.claude/skills'
              }
            />
            <Text variant="apoio" className="max-w-prose">
              No WSL, os downloads do navegador costumam ficar em
              /mnt/c/Users/seu-usuario/Downloads. No Windows sem WSL, extraia os arquivos em
              .claude\skills, dentro da sua pasta de usuário.
            </Text>
          </TabsContent>
          <TabsContent value="projeto" className="space-y-4">
            <Text className="max-w-prose">
              Instale dentro do repositório e faça o commit. Quem clonar o projeto já recebe as
              skills. Na pasta do projeto:
            </Text>
            <CodeBlock
              title="bash"
              highlight={false}
              code={
                'mkdir -p .claude/skills\nunzip ~/Downloads/padrao-setd-pe.zip -d .claude/skills\nunzip ~/Downloads/ui-ux-design-reviewer.zip -d .claude/skills'
              }
            />
          </TabsContent>
          <TabsContent value="site">
            <Typography>
              <p>
                No site, a skill serve para conversas e revisão de imagens. Para alterar o código de
                um projeto, use o Claude Code.
              </p>
              <ol>
                <li>
                  Ative a criação de arquivos e execução de código em <strong>Settings</strong>,{' '}
                  <strong>Capabilities</strong>.
                </li>
                <li>
                  Abra <strong>Plugins</strong>, clique em <strong>Add</strong> e em{' '}
                  <strong>Upload plugin</strong>. Em contas com o menu antigo, o caminho é{' '}
                  <strong>Customize</strong>, <strong>Skills</strong>,{' '}
                  <strong>Upload a skill</strong>.
                </li>
                <li>Envie o ZIP sem extrair.</li>
              </ol>
            </Typography>
          </TabsContent>
        </Tabs>

        <Alert className="max-w-3xl">
          <AlertTitle>A skill não apareceu?</AlertTitle>
          <AlertDescription>
            Digite /reload-skills no Claude Code. Se você instalou como plugin, e não pelo ZIP, o
            nome vem repetido: /padrao-setd-pe:padrao-setd-pe.
          </AlertDescription>
        </Alert>
        <Text variant="apoio" className="max-w-prose">
          Uma skill dá instruções ao Claude dentro do seu projeto. Antes de instalar qualquer uma,
          leia o arquivo SKILL.md e os scripts dela.
        </Text>
      </section>

      <section aria-labelledby="proximo" className="space-y-4 border-t border-contorno pt-10">
        <Text variant="secao" id="proximo">
          Próximo passo
        </Text>
        <Text className="max-w-prose">
          Com as duas instaladas, veja como trazer uma aplicação que já existe para o padrão.
        </Text>
        <ButtonLink to="/migracao">Migrar aplicação</ButtonLink>
      </section>
    </Container>
  );
}
