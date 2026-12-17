import { Breadcrumb } from '@/components/Breadcrumb';

export function BreadcrumbDemo() {
  return (
    <div className="space-y-4">
      <Breadcrumb
        items={[
          { label: 'Início', to: '/' },
          { label: 'Projetos', to: '/projetos' },
          { label: 'Portal do Servidor', to: '/projetos/portal' },
          { label: 'Máquinas', to: '/projetos/portal/maquinas' },
          { label: 'srv-app-01' }
        ]}
      />
      <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Configurações' }]} />
    </div>
  );
}
