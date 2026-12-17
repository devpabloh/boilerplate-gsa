import { Avatar, AvatarGroup } from '@/components/Avatar';

// Foto de exemplo gerada aqui mesmo, para o boilerplate não depender de imagem externa
const foto =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#337fff"/><circle cx="40" cy="30" r="14" fill="#e6f3ff"/><path d="M14 80c2-18 13-28 26-28s24 10 26 28z" fill="#e6f3ff"/></svg>'
  );

const equipe = [
  { name: 'Ana Beatriz Lima', src: foto },
  { name: 'Carlos Eduardo dos Santos' },
  { name: 'Fernanda Rocha' },
  { name: 'João Pedro' },
  { name: 'Mariana Alves' },
  { name: 'Rafael Costa' }
];

export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="flex items-center gap-3">
        <Avatar name="Ana Beatriz Lima" src={foto} size="sm" />
        <Avatar name="Ana Beatriz Lima" src={foto} />
        <Avatar name="Ana Beatriz Lima" src={foto} size="lg" />
      </div>
      <div className="flex items-center gap-3">
        <Avatar name="Carlos Eduardo dos Santos" />
        {/* Foto que não carrega: mostra as iniciais */}
        <Avatar name="Fernanda Rocha" src="/foto-que-nao-existe.jpg" />
      </div>
      <AvatarGroup people={equipe} max={4} />
    </div>
  );
}
