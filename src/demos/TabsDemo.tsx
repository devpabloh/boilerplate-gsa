import { FileText, History, Paperclip } from 'lucide-react';
import { Badge } from '@/components/Badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/Tabs';
import { Text } from '@/components/Text';

export function TabsDemo() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <Tabs defaultValue="dados">
        <TabsList aria-label="Seções do processo">
          <TabsTrigger value="dados">
            <FileText aria-hidden="true" />
            Dados
          </TabsTrigger>
          <TabsTrigger value="anexos">
            <Paperclip aria-hidden="true" />
            Anexos
            <Badge>3</Badge>
          </TabsTrigger>
          <TabsTrigger value="historico">
            <History aria-hidden="true" />
            Histórico
          </TabsTrigger>
          <TabsTrigger value="parecer" disabled>
            Parecer
          </TabsTrigger>
        </TabsList>
        <TabsContent value="dados">
          <Text>Processo SEI 1234.000567/2026-89, aberto em 02/12/2026.</Text>
        </TabsContent>
        <TabsContent value="anexos">
          <Text>Ofício, termo de referência e planilha de custos.</Text>
        </TabsContent>
        <TabsContent value="historico">
          <Text>Encaminhado à ATI em 05/12/2026.</Text>
        </TabsContent>
      </Tabs>

      <Tabs defaultValue="perfil" orientation="vertical" className="flex">
        <TabsList aria-label="Configurações">
          <TabsTrigger value="perfil">Perfil</TabsTrigger>
          <TabsTrigger value="notificacoes">Notificações</TabsTrigger>
          <TabsTrigger value="seguranca">Segurança</TabsTrigger>
        </TabsList>
        <TabsContent value="perfil">
          <Text>Nome, cargo e lotação.</Text>
        </TabsContent>
        <TabsContent value="notificacoes">
          <Text>Escolha que avisos receber por e-mail.</Text>
        </TabsContent>
        <TabsContent value="seguranca">
          <Text>Senha e verificação em duas etapas.</Text>
        </TabsContent>
      </Tabs>
    </div>
  );
}
