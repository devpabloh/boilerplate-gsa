import { Link } from 'react-router';
import { Container } from '@/components/Container';
import { Separator } from '@/components/Separator';
import { site } from '@/config/site';

const linkEstilo =
  'inline-flex min-h-8 items-center rounded-[4px] text-apoio underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sobre-marca';

/** Rodapé de todas as páginas: o sistema, o menu de novo e os canais oficiais do Estado. */
export function Footer() {
  return (
    <footer className="bg-institucional text-sobre-marca">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="space-y-2 sm:col-span-2 lg:col-span-1">
            <p className="text-subtitulo font-bold">{site.nome}</p>
            <p className="max-w-sm text-apoio">{site.descricao}</p>
          </div>

          <nav aria-labelledby="rodape-navegacao">
            <h2 id="rodape-navegacao" className="mb-2 text-apoio font-bold">
              Navegação
            </h2>
            <ul className="space-y-1">
              {site.navegacao.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkEstilo}>
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="rodape-padrao">
            <h2 id="rodape-padrao" className="mb-2 text-apoio font-bold">
              Padrão da SETD
            </h2>
            <ul className="space-y-1">
              {site.padraoOficial
                .filter((item) => item.principal)
                .map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={linkEstilo}>
                      {item.rotulo}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>

          <nav aria-labelledby="rodape-governo">
            <h2 id="rodape-governo" className="mb-2 text-apoio font-bold">
              Governo de Pernambuco
            </h2>
            <ul className="space-y-1">
              {site.linksExternos.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkEstilo}>
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Separator className="my-6 bg-white/25" />
        <p className="text-legenda">© {new Date().getFullYear()} Governo do Estado de Pernambuco</p>
      </Container>
    </footer>
  );
}
