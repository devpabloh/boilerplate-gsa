import { useSyncExternalStore } from 'react';

/** Acompanha uma media query, como '(min-width: 768px)'. Atualiza ao girar ou redimensionar. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (avisar) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', avisar);
      return () => mq.removeEventListener('change', avisar);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}
