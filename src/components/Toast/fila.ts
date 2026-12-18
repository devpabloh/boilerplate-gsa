// Fila de avisos, fora do React: toast() pode ser chamado de qualquer lugar
// (um handler, um serviço de API). O <Toaster /> lê esta fila.

export type Tom = 'info' | 'success' | 'danger';

export type Aviso = {
  id: number;
  title: string;
  description?: string;
  tone?: Tom;
  /** Botão de ação, como "Desfazer". `altText` diz ao leitor de tela como fazer o mesmo sem o aviso. */
  action?: { label: string; altText: string; onClick: () => void };
  /** Em ms. Padrão: 6000. Avisos com ação ficam 10000 (dá tempo de alcançar o botão). */
  duration?: number;
};

let avisos: Aviso[] = [];
let proximo = 1;
const ouvintes = new Set<() => void>();

function avisar() {
  ouvintes.forEach((o) => o());
}

export const filaDeAvisos = {
  assinar(o: () => void) {
    ouvintes.add(o);
    return () => ouvintes.delete(o);
  },
  ler: () => avisos,
  remover(id: number) {
    avisos = avisos.filter((a) => a.id !== id);
    avisar();
  }
};

/**
 * Mostra um aviso passageiro. Só para confirmação que não exige ação ("Rascunho salvo").
 * Erro que impede a tarefa vai junto do campo ou num Alert: o toast some e pode não ser lido.
 */
export function toast(aviso: Omit<Aviso, 'id'>) {
  const id = proximo++;
  // No máximo 3 na tela: o mais antigo sai
  avisos = [...avisos.slice(-2), { ...aviso, id }];
  avisar();
  return id;
}
