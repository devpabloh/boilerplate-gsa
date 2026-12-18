import { Direction as DirectionRadix } from 'radix-ui';

type Direcao = 'ltr' | 'rtl';

type DirectionProps = React.ComponentProps<'div'> & {
  dir: Direcao;
};

/**
 * Define a direção de escrita de um trecho (ou do app inteiro, perto da raiz).
 * Faz duas coisas que precisam andar juntas:
 *  - `dir` no HTML: o navegador espelha o texto e as propriedades lógicas (ps-, me-, start-);
 *  - contexto do Radix: setas do teclado em Tabs, Slider, menus e grupos seguem a direção.
 * Em RTL, use classes lógicas (ps-4, ms-auto, start-0) em vez de pl-/ml-/left-.
 * Para ler a direção no código: `Direction.useDirection()` do pacote radix-ui.
 */
export function Direction({ dir, ...props }: DirectionProps) {
  return (
    <DirectionRadix.Provider dir={dir}>
      <div dir={dir} {...props} />
    </DirectionRadix.Provider>
  );
}
