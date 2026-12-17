import { Button } from './components/Button';

export function App() {
  return (
    <main className="min-h-screen space-y-4 bg-superficie p-8 text-conteudo">
      <h1 className="text-2xl font-bold">Boilerplate GSA</h1>
      <p className="bg-marca p-4 text-sobre-marca">Semântico</p>
      <p className="bg-[var(--color-light-blue-default)] p-4 text-sobre-marca">Primitivo</p>
      <p className="text-conteudo-sec">conteudo-sec</p>
      <p className="text-erro">texto de erro</p>
      <div className="h-4 w-10 border-2 border-contorno"></div>
      <Button> Está funcionando</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="danger">Perígo</Button>
      <Button disabled>Disabled</Button>
    </main>
  );
}
