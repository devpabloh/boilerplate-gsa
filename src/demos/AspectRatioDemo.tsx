import { AspectRatio } from '@/components/AspectRatio';

const paisagem =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#0034b7"/><circle cx="124" cy="24" r="10" fill="#ffdf75"/><path d="M0 90 50 40l30 30 20-18 60 38z" fill="#337fff"/></svg>'
  );

export function AspectRatioDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {(
        [
          ['16:9', 16 / 9],
          ['4:3', 4 / 3],
          ['1:1', 1]
        ] as const
      ).map(([nome, ratio]) => (
        <figure key={nome} className="space-y-2">
          <AspectRatio ratio={ratio} className="rounded-campo bg-superficie-alt">
            <img src={paisagem} alt="Ilustração de montanhas e sol" className="object-cover" />
          </AspectRatio>
          <figcaption className="text-legenda text-conteudo-sec">Proporção {nome}</figcaption>
        </figure>
      ))}
    </div>
  );
}
