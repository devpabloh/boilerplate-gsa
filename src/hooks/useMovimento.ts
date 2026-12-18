import { useState } from 'react';
import { useMediaQuery } from './useMediaQuery';

/**
 * Controle de animação contínua. Tudo que se move sozinho por mais de 5 segundos precisa de
 * um jeito de parar (WCAG 2.2.2): use com o <PauseButton>. Com "reduzir movimento" ligado no
 * sistema, `parado` já começa verdadeiro e o botão nem precisa aparecer (`reduzir`).
 */
export function useMovimento() {
  const reduzir = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [pausado, setPausado] = useState(false);

  return {
    reduzir,
    pausado,
    parado: reduzir || pausado,
    alternar: () => setPausado((p) => !p)
  };
}
