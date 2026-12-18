import { useSyncExternalStore } from 'react';

// Tema e tamanho da fonte. Usam as mesmas chaves e valores da GovBar oficial da SETD, então
// a escolha vale também em outro sistema no mesmo endereço. O index.html aplica as duas
// antes do React, para a tela não piscar no carregamento.

const TEMA = 'theme';
const FONTE = 'fontSizeIndex';
const escalas = [0.8, 0.9, 1, 1.1, 1.2];
const PADRAO = 2;

const ouvintes = new Set<() => void>();

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  return () => {
    ouvintes.delete(avisar);
  };
}

function salvar(chave: string, valor: string) {
  try {
    localStorage.setItem(chave, valor);
  } catch {
    // Armazenamento bloqueado: a escolha vale só até recarregar
  }
  ouvintes.forEach((avisar) => avisar());
}

export function useTema() {
  const escuro = useSyncExternalStore(assinar, () =>
    document.documentElement.classList.contains('dark')
  );

  return {
    escuro,
    alternarTema: () => {
      document.documentElement.classList.toggle('dark', !escuro);
      salvar(TEMA, escuro ? 'light' : 'dark');
    }
  };
}

export function useTamanhoFonte() {
  const indice = useSyncExternalStore(assinar, () => {
    const i = Number(document.documentElement.dataset.fonte ?? PADRAO);
    return i in escalas ? i : PADRAO;
  });

  function definir(i: number) {
    document.documentElement.dataset.fonte = String(i);
    document.documentElement.style.fontSize = `calc(${escalas[i]} * var(--root-font-size))`;
    salvar(FONTE, String(i));
  }

  return {
    porcentagem: Math.round(escalas[indice] * 100),
    diminuir: indice > 0 ? () => definir(indice - 1) : undefined,
    aumentar: indice < escalas.length - 1 ? () => definir(indice + 1) : undefined,
    restaurar: () => definir(PADRAO)
  };
}
