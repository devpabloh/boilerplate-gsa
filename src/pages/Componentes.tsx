import { useState } from 'react';
import { CircleAlert, Pencil, Search, Trash2, X } from 'lucide-react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/Alert';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { ButtonIcon } from '@/components/ButtonIcon';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/Card';
import { Container } from '@/components/Container';
import { DataTable, type Column } from '@/components/DataTable';
import { Demos } from '@/demos';
import { Icon } from '@/components/Icons';
import { InputText } from '@/components/InputText';
import { Loading } from '@/components/Loading';
import { Skeleton } from '@/components/Skeleton';
import { Text } from '@/components/Text';
import { ScrollArea } from '@/components/ScrollArea';
import { Slider } from '@/components/Slider';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/Table';
import { Tooltip } from '@/components/Tooltip';
import { useTitulo } from '@/hooks/useTitulo';

export function Componentes() {
  useTitulo('Componentes');

  return (
    <Container className="space-y-8 py-8">
      <Text variant="titulo">Componentes</Text>

      <section className="space-y-2">
        <Text variant="secao">Tipografia</Text>
        <Text variant="subtitulo">Subtítulo</Text>
        <Text>Corpo: o texto padrão, sem passar variante.</Text>
        <Text variant="apoio">Apoio: informação secundária.</Text>
        <Text variant="legenda">Legenda: o menor tamanho permitido.</Text>
      </section>

      <section className="space-y-2">
        <Text variant="secao">Casos especiais</Text>
        <Text variant="secao" as="h3">
          Parece seção, mas é h3
        </Text>
        <Text className="text-erro">Corpo em vermelho, sem perder o tamanho</Text>
      </section>

      <section className="space-y-2">
        <Text variant="secao">Botões</Text>
        <div className="flex flex-wrap gap-4">
          <Button>Primário</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Perigo</Button>
          <Button disabled>Desabilitado</Button>
        </div>
      </section>

      <section className="space-y-2">
        <Text variant="secao">Container</Text>
        <Container size="sm" className="border border-dashed border-contorno py-4">
          <Text variant="apoio">size=&quot;sm&quot;: até 768px, para formulários.</Text>
        </Container>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Cards</Text>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle as="h3">Sem elevação</CardTitle>
              <CardDescription>Só a borda separa o card do fundo.</CardDescription>
            </CardHeader>
            <CardContent>
              <Text>O padrão, para cards lado a lado em listas.</Text>
            </CardContent>
          </Card>

          <Card elevation="low">
            <CardHeader>
              <CardTitle as="h3">Elevação baixa</CardTitle>
              <CardDescription>Sombra suave.</CardDescription>
            </CardHeader>
            <CardContent>
              <Text>Com rodapé de ações.</Text>
            </CardContent>
            <CardFooter>
              <Button size="sm">Abrir projeto</Button>
              <Button size="sm" variant="outline">
                Editar projeto
              </Button>
            </CardFooter>
          </Card>

          <Card elevation="high">
            <CardHeader>
              <CardTitle as="h3">Elevação alta</CardTitle>
            </CardHeader>
            <CardContent>
              <Text>Para destacar um card sobre os outros.</Text>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Badges</Text>
        <div className="flex flex-wrap gap-3">
          <Badge>Em análise</Badge>
          <Badge variant="success">Aprovado</Badge>
          <Badge variant="warning">Pendente</Badge>
          <Badge variant="danger">Recusado</Badge>
          <Badge variant="neutral">Arquivado</Badge>
        </div>
        <div className="flex flex-wrap gap-3">
          <Badge size="lg" variant="success">
            Tamanho grande
          </Badge>
        </div>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Ícones e botões de ícone</Text>
        <div className="flex flex-wrap items-center gap-3">
          <Icon icon={Search} />
          <Icon icon={CircleAlert} label="Atenção" className="text-erro" />
          <ButtonIcon icon={Pencil} aria-label="Editar projeto" />
          <ButtonIcon icon={Trash2} variant="danger" aria-label="Excluir projeto" />
          <ButtonIcon icon={X} size="sm" aria-label="Fechar" />
          <Button variant="ghost">Botão ghost</Button>
          <Button loading>Salvando</Button>
        </div>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Tooltip</Text>
        <Text variant="apoio">
          Passe o mouse ou use Tab. Esc fecha. Os botões de ícone acima já usam o tooltip.
        </Text>
        <div className="flex flex-wrap gap-3">
          <Tooltip content="Acima, o padrão">
            <Button variant="outline">Em cima</Button>
          </Tooltip>
          <Tooltip content="Abaixo do botão" side="bottom">
            <Button variant="outline">Embaixo</Button>
          </Tooltip>
          <Tooltip content="À esquerda" side="left">
            <Button variant="outline">Esquerda</Button>
          </Tooltip>
          <Tooltip content="À direita" side="right">
            <Button variant="outline">Direita</Button>
          </Tooltip>
          <Tooltip content="Os dados serão enviados para análise da unidade responsável.">
            <Button>Enviar para análise</Button>
          </Tooltip>
        </div>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Slider</Text>
        <SliderExemplo />
      </section>

      <section className="space-y-4">
        <Text variant="secao">Campo de texto</Text>
        <FormularioExemplo />
      </section>

      <section className="max-w-2xl space-y-4">
        <Text variant="secao">Alertas</Text>
        <Alert>
          <AlertTitle>Manutenção programada</AlertTitle>
          <AlertDescription>O sistema ficará fora do ar no sábado, das 8h às 12h.</AlertDescription>
        </Alert>
        <Alert variant="success">
          <AlertTitle>Projeto aprovado</AlertTitle>
          <AlertDescription>A equipe já pode cadastrar os recursos.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline">
              Ver projeto
            </Button>
          </AlertAction>
        </Alert>
        <Alert variant="warning">
          <AlertTitle>Sua sessão expira em 5 minutos</AlertTitle>
          <AlertDescription>
            Salve o que estiver fazendo para não perder as alterações.
          </AlertDescription>
          <AlertAction>
            <Button size="sm">Continuar conectado</Button>
            <Button size="sm" variant="ghost">
              Sair agora
            </Button>
          </AlertAction>
        </Alert>
        <Alert variant="danger">
          <AlertTitle>Não foi possível carregar os projetos</AlertTitle>
          <AlertDescription>Verifique sua conexão e tente de novo.</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="danger">
              Tentar de novo
            </Button>
          </AlertAction>
        </Alert>
        <Alert variant="info" icon={null}>
          <AlertDescription>Alerta sem ícone e só com descrição.</AlertDescription>
        </Alert>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Carregamento</Text>
        <Loading />
        <Loading label="Carregando projetos..." showLabel />
        <div aria-busy="true" className="max-w-sm space-y-3">
          <span className="sr-only">Carregando card...</span>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Tabela de dados (DataTable)</Text>
        <TabelaExemplo />
      </section>

      <section className="max-w-2xl space-y-4">
        <Text variant="secao">Tabela simples (Table)</Text>
        <Table caption="Custo mensal por ambiente" striped>
          <TableHeader>
            <TableRow>
              <TableHead>Ambiente</TableHead>
              <TableHead align="right">Máquinas</TableHead>
              <TableHead align="right">Custo (R$)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {custos.map((c) => (
              <TableRow key={c.ambiente}>
                <TableHead scope="row">{c.ambiente}</TableHead>
                <TableCell align="right">{c.maquinas}</TableCell>
                <TableCell align="right">{reais.format(c.custo)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableHead scope="row">Total</TableHead>
              <TableCell align="right">{custos.reduce((s, c) => s + c.maquinas, 0)}</TableCell>
              <TableCell align="right">
                {reais.format(custos.reduce((s, c) => s + c.custo, 0))}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </section>

      <section className="space-y-4">
        <Text variant="secao">Área de rolagem</Text>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Text variant="subtitulo" as="h3">
              Vertical
            </Text>
            <ScrollArea
              label="Histórico de alterações"
              className="h-64 rounded-campo border border-contorno-suave"
            >
              <ol className="divide-y divide-contorno">
                {historico.map((item) => (
                  <li key={item.id} className="px-4 py-3">
                    <Text>{item.acao}</Text>
                    <Text variant="legenda">{item.quando}</Text>
                  </li>
                ))}
              </ol>
            </ScrollArea>
          </div>

          <div className="space-y-2">
            <Text variant="subtitulo" as="h3">
              Sem rolagem
            </Text>
            <ScrollArea
              label="Avisos"
              className="h-64 rounded-campo border border-contorno-suave p-4"
            >
              <Text variant="apoio">
                Pouco conteúdo: a área não rola e não recebe foco pelo Tab.
              </Text>
            </ScrollArea>
          </div>
        </div>

        <Text variant="subtitulo" as="h3">
          Horizontal
        </Text>
        <ScrollArea label="Ambientes do projeto" orientation="horizontal" className="pb-2">
          <ul className="flex gap-4">
            {[
              'Produção',
              'Homologação',
              'Desenvolvimento',
              'Testes',
              'Treinamento',
              'Contingência'
            ].map((ambiente) => (
              <li key={ambiente}>
                <Card className="w-56 p-6">
                  <CardTitle as="h4">{ambiente}</CardTitle>
                  <CardDescription>3 máquinas</CardDescription>
                </Card>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </section>

      <Demos />
    </Container>
  );
}

type Projeto = {
  id: number;
  nome: string;
  unidade: string;
  situacao: 'aprovado' | 'pendente' | 'recusado';
  recursos: number;
  atualizadoEm: Date | null;
};

const projetos: Projeto[] = [
  {
    id: 1,
    nome: 'Portal do Servidor',
    unidade: 'GSA',
    situacao: 'aprovado',
    recursos: 12,
    atualizadoEm: new Date(2026, 11, 10)
  },
  {
    id: 2,
    nome: 'Atlas',
    unidade: 'GSA',
    situacao: 'pendente',
    recursos: 1280,
    atualizadoEm: new Date(2026, 11, 16)
  },
  {
    id: 3,
    nome: 'Emissão de certidões',
    unidade: 'SAD',
    situacao: 'recusado',
    recursos: 3,
    atualizadoEm: null
  },
  {
    id: 4,
    nome: 'Agenda de vacinação',
    unidade: 'SES',
    situacao: 'aprovado',
    recursos: 45,
    atualizadoEm: new Date(2026, 10, 2)
  }
];

const situacoes = {
  aprovado: { texto: 'Aprovado', variant: 'success' },
  pendente: { texto: 'Pendente', variant: 'warning' },
  recusado: { texto: 'Recusado', variant: 'danger' }
} as const;

const colunas: Column<Projeto>[] = [
  { id: 'nome', header: 'Projeto', accessor: (p) => p.nome, sortable: true },
  { id: 'unidade', header: 'Unidade', accessor: (p) => p.unidade, sortable: true },
  {
    id: 'situacao',
    header: 'Situação',
    accessor: (p) => situacoes[p.situacao].texto,
    cell: (p) => (
      <Badge variant={situacoes[p.situacao].variant}>{situacoes[p.situacao].texto}</Badge>
    ),
    sortable: true
  },
  {
    id: 'recursos',
    header: 'Recursos',
    accessor: (p) => p.recursos,
    align: 'right',
    sortable: true
  },
  { id: 'atualizado', header: 'Atualizado em', accessor: (p) => p.atualizadoEm, sortable: true },
  {
    id: 'acoes',
    header: 'Ações',
    align: 'right',
    cell: (p) => (
      <div className="flex justify-end gap-1">
        <ButtonIcon icon={Pencil} size="sm" aria-label={`Editar ${p.nome}`} />
        <ButtonIcon icon={Trash2} size="sm" aria-label={`Excluir ${p.nome}`} />
      </div>
    )
  }
];

function SliderExemplo() {
  const [memoria, setMemoria] = useState(8);

  return (
    <div className="max-w-sm space-y-6">
      <Slider
        label="Armazenamento"
        min={10}
        max={500}
        step={10}
        defaultValue={100}
        formatValue={(v) => `${v} GB`}
        hint="Pode ser aumentado depois, mas não reduzido."
        showLimits
      />

      <Slider
        label="Memória da máquina virtual"
        min={2}
        max={64}
        step={2}
        value={memoria}
        onValueChange={setMemoria}
        formatValue={(v) => `${v} GB`}
      />
      <Text variant="apoio">
        Valor controlado: {memoria} GB{memoria > 32 && ', acima de 32 GB precisa de aprovação.'}
      </Text>

      <Slider label="Processadores" min={1} max={16} defaultValue={4} disabled />
    </div>
  );
}

const historico = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  acao: ['Máquina criada', 'Memória alterada para 16 GB', 'Projeto transferido', 'Acesso aprovado'][
    i % 4
  ],
  quando: `${17 - Math.floor(i / 3)}/12/2026, ${String(18 - (i % 9)).padStart(2, '0')}:00`
}));

const reais = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 });

const custos = [
  { ambiente: 'Produção', maquinas: 12, custo: 18450.9 },
  { ambiente: 'Homologação', maquinas: 6, custo: 4120.5 },
  { ambiente: 'Desenvolvimento', maquinas: 4, custo: 980 }
];

function TabelaExemplo() {
  const [estado, setEstado] = useState<'dados' | 'carregando' | 'vazio'>('dados');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => setEstado('dados')}>
          Com dados
        </Button>
        <Button size="sm" variant="outline" onClick={() => setEstado('carregando')}>
          Carregando
        </Button>
        <Button size="sm" variant="outline" onClick={() => setEstado('vazio')}>
          Vazia
        </Button>
      </div>

      <DataTable
        caption="Projetos cadastrados"
        columns={colunas}
        data={estado === 'vazio' ? [] : projetos}
        getRowKey={(p) => p.id}
        loading={estado === 'carregando'}
        initialSort={{ columnId: 'nome', direction: 'asc' }}
        striped
        emptyState={
          <div className="flex flex-col items-center gap-3">
            <Text>Nenhum projeto cadastrado ainda.</Text>
            <Button size="sm">Cadastrar projeto</Button>
          </div>
        }
      />
    </div>
  );
}

function FormularioExemplo() {
  const [erro, setErro] = useState<string>();
  const [enviando, setEnviando] = useState(false);

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const cpf = String(new FormData(evento.currentTarget).get('cpf') ?? '').replace(/\D/g, '');

    if (cpf.length !== 11) {
      setErro('CPF incompleto. Digite os 11 números.');
      evento.currentTarget.querySelector<HTMLInputElement>('#cpf')?.focus();
      return;
    }

    setErro(undefined);
    setEnviando(true);
    setTimeout(() => setEnviando(false), 1500);
  }

  return (
    <form onSubmit={enviar} noValidate className="max-w-sm space-y-4">
      <InputText
        id="cpf"
        name="cpf"
        label="CPF"
        inputMode="numeric"
        autoComplete="off"
        placeholder="000.000.000-00"
        hint="Pode digitar com ou sem pontos."
        error={erro}
        required
      />
      <InputText name="apelido" label="Apelido" />
      <Button type="submit" loading={enviando}>
        Enviar cadastro
      </Button>
    </form>
  );
}
