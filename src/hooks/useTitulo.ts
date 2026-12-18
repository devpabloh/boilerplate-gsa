import { useEffect } from 'react';
import { site } from '@/config/site';

/**
 * Título da aba: "Projetos | Nome do sistema". Cada página precisa do seu: é o que aparece
 * no histórico e a primeira coisa que o leitor de tela diz. Sem argumento, só o nome do sistema.
 *
 * Não use a tag <title> do React aqui: ela somaria com a do index.html, e o navegador fica
 * com a primeira.
 */
export function useTitulo(pagina?: string) {
  useEffect(() => {
    document.title = pagina ? `${pagina} | ${site.nome}` : site.nome;
  }, [pagina]);
}
