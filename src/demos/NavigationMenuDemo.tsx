import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger
} from '@/components/NavigationMenu';

const servicos = [
  {
    to: '/servicos/maquinas',
    titulo: 'Máquinas virtuais',
    descricao: 'Peça, renove e desligue máquinas.'
  },
  {
    to: '/servicos/dominios',
    titulo: 'Domínios',
    descricao: 'Endereços .pe.gov.br e certificados.'
  },
  { to: '/servicos/backup', titulo: 'Backup', descricao: 'Rotinas e restauração de dados.' },
  {
    to: '/servicos/banco',
    titulo: 'Banco de dados',
    descricao: 'PostgreSQL e SQL Server gerenciados.'
  }
];

export function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Navegação principal">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink to="/">Início</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Serviços</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-1 sm:w-[32rem] sm:grid-cols-2">
              {servicos.map((s) => (
                <li key={s.to}>
                  <NavigationMenuLink to={s.to} description={s.descricao}>
                    {s.titulo}
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink to="/projetos">Projetos</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink to="/ajuda">Ajuda</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
