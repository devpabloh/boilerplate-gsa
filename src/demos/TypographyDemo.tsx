import { Typography } from '@/components/Typography';

export function TypographyDemo() {
  return (
    <Typography>
      <h3>Como pedir uma máquina virtual</h3>
      <p>
        O pedido é feito pelo portal e leva <strong>até 3 dias úteis</strong>. Antes de começar,
        leia a <a href="#politica">política de uso</a> e confira se o projeto já tem cadastro.
      </p>
      <h4>O que você vai precisar</h4>
      <ul>
        <li>Número do projeto</li>
        <li>
          Tamanho da máquina
          <ul>
            <li>Processador e memória</li>
            <li>Espaço em disco</li>
          </ul>
        </li>
      </ul>
      <h4>Passo a passo</h4>
      <ol>
        <li>Entre no portal com a sua conta gov.br.</li>
        <li>
          Escolha <em>Novo pedido</em> e aperte <kbd>Enter</kbd>.
        </li>
        <li>
          Depois de aprovado, conecte com <code>ssh usuario@servidor</code>.
        </li>
      </ol>
      <blockquote>
        <p>Pedidos de produção precisam de justificativa assinada pela chefia.</p>
      </blockquote>
      <pre tabIndex={0} aria-label="Exemplo de conexão">
        <code>ssh ana.lima@servidor.pe.gov.br -p 22</code>
      </pre>
      <table>
        <caption>Prazos por ambiente</caption>
        <thead>
          <tr>
            <th scope="col">Ambiente</th>
            <th scope="col">Prazo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Homologação</td>
            <td>1 dia útil</td>
          </tr>
          <tr>
            <td>Produção</td>
            <td>3 dias úteis</td>
          </tr>
        </tbody>
      </table>
      <hr />
      <p>
        <small>Atualizado em 18/12/2026.</small>
      </p>
    </Typography>
  );
}
