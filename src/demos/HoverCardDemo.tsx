import { CalendarDays } from 'lucide-react';
import { Avatar } from '@/components/Avatar';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/HoverCard';
import { Text } from '@/components/Text';

export function HoverCardDemo() {
  return (
    <Text>
      Pedido aprovado por{' '}
      <HoverCard>
        <HoverCardTrigger asChild>
          <a href="#pessoa-ana" className="font-medium text-link underline">
            Ana Lima
          </a>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar name="Ana Lima" />
            <div className="space-y-1">
              <Text variant="corpo" as="p" className="font-semibold">
                Ana Lima
              </Text>
              <Text variant="apoio">Gerente de Infraestrutura · ATI</Text>
              <Text variant="legenda" className="flex items-center gap-1">
                <CalendarDays aria-hidden="true" className="size-3.5" />
                Na ATI desde março de 2019
              </Text>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>{' '}
      em 05/12/2026.
    </Text>
  );
}
