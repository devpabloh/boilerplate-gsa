import { FileText, LayoutDashboard, Server, Settings, Users } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarLayout,
  SidebarTrigger
} from '@/components/Sidebar';
import { Text } from '@/components/Text';

export function SidebarDemo() {
  return (
    <SidebarLayout
      storageKey="demo-sidebar"
      className="h-[28rem] overflow-hidden rounded-cartao border border-contorno"
    >
      <Sidebar label="Menu principal">
        <SidebarHeader
          title="Nuvem PE"
          logo={
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-campo bg-marca text-apoio font-bold text-sobre-marca"
            >
              N
            </span>
          }
        />
        <SidebarContent>
          <SidebarGroup label="Geral">
            <SidebarItem to="/componentes" end icon={LayoutDashboard}>
              Painel
            </SidebarItem>
            <SidebarItem to="/componentes/maquinas" icon={Server} count={3}>
              Máquinas virtuais
            </SidebarItem>
            <SidebarItem to="/componentes/relatorios" icon={FileText}>
              Relatórios
            </SidebarItem>
          </SidebarGroup>
          <SidebarGroup label="Administração">
            <SidebarItem to="/componentes/equipe" icon={Users}>
              Equipe
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarItem to="/componentes/configuracoes" icon={Settings}>
            Configurações
          </SidebarItem>
        </SidebarFooter>
      </Sidebar>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-contorno px-4">
          <SidebarTrigger />
          <Text variant="subtitulo" as="p">
            Conteúdo da página
          </Text>
        </div>
        <div className="p-4">
          <Text variant="apoio">
            Clique nos links: o item da página atual fica destacado (aria-current).
          </Text>
        </div>
      </div>
    </SidebarLayout>
  );
}
