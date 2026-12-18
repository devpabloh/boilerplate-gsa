import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Loading } from '@/components/Loading';
import { Footer } from '@/core-components/Footer';
import { Header } from '@/core-components/Header';

/** Moldura das páginas: pular para o conteúdo, Header, a página da rota (Outlet) e Footer. */
export function Layout() {
  const { pathname } = useLocation();
  const tipo = useNavigationType();
  const conteudo = useRef<HTMLElement>(null);

  // Só o primeiro trecho: ir de /projetos para /projetos/123 fica a cargo da própria página
  const secao = pathname.split('/')[1];
  const anterior = useRef(secao);

  // Sem recarregar a página, o navegador não avisa a troca: o foco vai para o conteúdo novo
  // e a rolagem volta ao topo (menos no Voltar, que restaura a posição sozinho)
  useEffect(() => {
    if (anterior.current === secao) return;
    anterior.current = secao;
    conteudo.current?.focus({ preventScroll: true });
    if (tipo !== 'POP') window.scrollTo(0, 0);
  }, [secao, tipo]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-campo bg-marca px-4 py-3 font-medium text-sobre-marca focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:outline-2 focus:outline-offset-2 focus:outline-sobre-marca"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main ref={conteudo} id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        <ErrorBoundary key={secao}>
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center">
                <Loading label="Carregando página..." showLabel />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
