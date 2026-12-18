import { lazy } from 'react';
import { Route, Routes } from 'react-router';
import { Home } from '@/pages/Home';
import { Layout } from '@/pages/Layout';
import { NaoEncontrada } from '@/pages/NaoEncontrada';

// Cada página pesada vira um arquivo à parte, baixado só quando alguém a abre
const Componentes = lazy(() =>
  import('@/pages/Componentes').then((m) => ({ default: m.Componentes }))
);

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {/* O /* segura os links dos exemplos (menus, breadcrumb) dentro do catálogo */}
        <Route path="/componentes/*" element={<Componentes />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}
