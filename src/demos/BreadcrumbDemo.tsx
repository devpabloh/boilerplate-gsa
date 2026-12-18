import { Breadcrumb } from '@/components/Breadcrumb';

export function BreadcrumbDemo() {
  return (
    <div className="space-y-4">
      <Breadcrumb
        items={[
          { label: 'Início', to: '/componentes' },
          { label: 'Projetos', to: '/componentes/projetos' },
          { label: 'Portal do Servidor', to: '/componentes/projetos/portal' },
          { label: 'Máquinas', to: '/componentes/projetos/portal/maquinas' },
          { label: 'srv-app-01' }
        ]}
      />
      <Breadcrumb items={[{ label: 'Início', to: '/componentes' }, { label: 'Configurações' }]} />
    </div>
  );
}
