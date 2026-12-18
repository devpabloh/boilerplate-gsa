import { useCallback } from 'react';
import { useSearchParams } from 'react-router';

/**
 * Estado guardado na URL (?chave=valor), para a tela poder ser compartilhada, salva nos
 * favoritos ou aberta por um deep link já no mesmo filtro, aba ou página.
 * O valor padrão não aparece na URL, para ela ficar curta.
 *
 * `replace: true` (padrão) troca a entrada do histórico: mudar filtro não enche o "Voltar".
 * Use `replace: false` quando cada mudança deve ser um passo do histórico (ex.: abas).
 */
export function useUrlState(chave: string, padrao: string, { replace = true } = {}) {
  const [params, setParams] = useSearchParams();
  const valor = params.get(chave) ?? padrao;

  const definir = useCallback(
    (novo: string) =>
      setParams(
        () => {
          // Parte da URL real, e não do `atuais` do react-router: duas chamadas seguidas no
          // mesmo clique (setStatus + setPagina) usariam os mesmos parâmetros antigos e a
          // segunda apagaria a primeira. O BrowserRouter atualiza a URL na hora, então isso soma.
          const proximos = new URLSearchParams(window.location.search);
          if (novo === padrao || novo === '') proximos.delete(chave);
          else proximos.set(chave, novo);
          return proximos;
        },
        { replace }
      ),
    [chave, padrao, replace, setParams]
  );

  return [valor, definir] as const;
}
