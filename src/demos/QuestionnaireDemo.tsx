import { useState } from 'react';
import { CodeBlock } from '@/components/CodeBlock';
import { Questionnaire, type Answers, type Question } from '@/components/Questionnaire';

const perguntas: Question[] = [
  {
    id: 'servico',
    type: 'single',
    title: 'Qual serviço você usou?',
    options: ['Pedido de máquina virtual', 'Domínio e certificado', 'Backup e restauração'],
    required: true
  },
  {
    id: 'canais',
    type: 'multiple',
    title: 'Por onde você pediu ajuda?',
    description: 'Marque todos que usou.',
    options: ['Portal', 'E-mail', 'Telefone', 'Chat']
  },
  {
    id: 'nota',
    type: 'scale',
    title: 'Quanto o atendimento resolveu o seu problema?',
    labels: ['nada', 'totalmente'],
    required: true
  },
  {
    id: 'comentario',
    type: 'text',
    title: 'O que podemos melhorar?',
    placeholder: 'Escreva com suas palavras',
    maxLength: 500
  }
];

export function QuestionnaireDemo() {
  const [enviado, setEnviado] = useState<Answers>();

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Questionnaire
        title="Pesquisa de satisfação"
        questions={perguntas}
        onSubmit={async (r) => {
          await new Promise((ok) => setTimeout(ok, 800));
          setEnviado(r);
        }}
      />
      {enviado && (
        <CodeBlock
          title="respostas.json"
          highlight={false}
          code={JSON.stringify(enviado, null, 2)}
        />
      )}
    </div>
  );
}
