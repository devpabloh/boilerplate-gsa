import { Navigate, Outlet, useLocation } from 'react-router';
import { Loading } from '@/components/Loading';

type ProtectedRouteProps = {
  /** Se a pessoa pode ver as rotas filhas. Quem decide é o contexto de autenticação do projeto. */
  allowed: boolean;
  /** Enquanto a sessão é verificada. Sem isso, a pessoa seria redirecionada antes da resposta. */
  loading?: boolean;
  /** Para onde mandar quem não pode entrar. */
  redirectTo?: string;
};

/**
 * Envolve rotas que exigem permissão. Só esconde a tela: quem garante o acesso é o backend.
 *
 * <Route element={<ProtectedRoute allowed={autenticado} loading={verificando} />}>
 *   <Route path="/projetos" element={<PageProjetos />} />
 * </Route>
 */
export function ProtectedRoute({
  allowed,
  loading = false,
  redirectTo = '/login'
}: ProtectedRouteProps) {
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loading label="Verificando acesso..." showLabel />
      </div>
    );
  }

  if (!allowed) {
    // Guarda a página pedida, para voltar a ela depois do login
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  return <Outlet />;
}
