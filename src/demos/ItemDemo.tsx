import { FileText, Server, ShieldCheck } from 'lucide-react';
import { Avatar } from '@/components/Avatar';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icons';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle
} from '@/components/Item';

export function ItemDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ItemGroup aria-label="Máquinas do projeto">
        <Item variant="outline">
          <ItemMedia>
            <Icon icon={Server} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>srv-app-01</ItemTitle>
            <ItemDescription>4 vCPU · 16 GB · Ubuntu 24.04</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge variant="success">Ativa</Badge>
          </ItemActions>
        </Item>
        <Item variant="outline">
          <ItemMedia>
            <Icon icon={ShieldCheck} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Certificado SSL</ItemTitle>
            <ItemDescription>Vence em 12 dias</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline" aria-label="Renovar certificado SSL">
              Renovar
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>

      <ItemGroup aria-label="Responsáveis">
        <Item variant="muted" size="sm">
          <Avatar name="Ana Beatriz Lima" size="sm" />
          <ItemContent>
            <ItemTitle>Ana Beatriz Lima</ItemTitle>
            <ItemDescription>Gestora do projeto</ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="muted" size="sm">
          <ItemMedia className="size-8">
            <Icon icon={FileText} size="sm" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>termo-de-abertura.pdf</ItemTitle>
            <ItemDescription>PDF · 240 KB</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="ghost" aria-label="Baixar termo-de-abertura.pdf">
              Baixar
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    </div>
  );
}
