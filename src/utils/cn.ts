import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Ensina ao twMerge os nomes criados no @theme do global.css.
// Sem isso, ele não sabe que `text-corpo` é tamanho e `rounded-cartao` é raio, e resolve errado.
// Ao criar um tamanho de texto, raio ou sombra novo no @theme, acrescente o nome aqui.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['titulo', 'secao', 'subtitulo', 'corpo', 'apoio', 'legenda'],
      radius: ['campo', 'cartao'],
      shadow: ['baixa', 'media', 'alta']
    }
  }
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
