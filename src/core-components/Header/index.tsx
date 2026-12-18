import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu } from 'lucide-react';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Icon } from '@/components/Icons';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList
} from '@/components/NavigationMenu';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/Sheet';
import { site } from '@/config/site';
import { GovBar } from '@/core-components/GovBar';

/** Topo de todas as páginas: barra do governo, nome do sistema e menu. Os links vêm de config/site. */
export function Header() {
  return (
    <header>
      <GovBar />
      <div className="border-b border-contorno">
        <Container className="flex min-h-16 items-center justify-between gap-4">
          {/* Só texto: troque pelo logo oficial do órgão quando houver o arquivo */}
          <Link
            to="/"
            className="rounded-campo py-2 text-subtitulo font-bold text-conteudo hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
          >
            {site.nome}
          </Link>

          <NavigationMenu aria-label="Principal" className="hidden md:block">
            <NavigationMenuList>
              {site.navegacao.map((item) => (
                <NavigationMenuItem key={item.to}>
                  <NavigationMenuLink to={item.to}>{item.rotulo}</NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <MenuCelular />
        </Container>
      </div>
    </header>
  );
}

function MenuCelular() {
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();
  const navegou = useRef(false);

  return (
    <Sheet open={aberto} onOpenChange={setAberto}>
      <SheetTrigger asChild>
        <Button variant="ghost" className="md:hidden">
          <Icon icon={Menu} />
          Menu
        </Button>
      </SheetTrigger>
      <SheetContent
        aria-describedby={undefined}
        onOpenAutoFocus={() => {
          navegou.current = false;
        }}
        onCloseAutoFocus={(e) => {
          // Trocou de página: o foco é do conteúdo novo (Layout), não do botão Menu
          if (navegou.current) e.preventDefault();
        }}
      >
        <SheetTitle>Menu</SheetTitle>
        <nav aria-label="Principal">
          <ul className="flex flex-col gap-1">
            {site.navegacao.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => {
                    navegou.current = item.to !== pathname;
                    setAberto(false);
                  }}
                  className="flex min-h-12 items-center rounded-campo px-4 text-corpo font-medium text-conteudo hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-foco aria-[current=page]:bg-marca-suave aria-[current=page]:font-bold aria-[current=page]:text-link"
                >
                  {item.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
