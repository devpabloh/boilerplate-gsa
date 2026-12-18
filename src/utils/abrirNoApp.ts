/**
 * Tenta abrir o app nativo e, se nada acontecer, vai para `fallbackUrl` (loja ou versão web).
 *
 * Prefira Universal Links (iOS) e App Links (Android): um link https comum, que o celular
 * abre no app quando ele está instalado, sem truque nenhum. Eles pedem os arquivos
 * public/.well-known/apple-app-site-association e assetlinks.json com os dados do app.
 * Esta função serve para esquemas próprios (govpe://...), que não têm fallback sozinhos.
 */
export function abrirNoApp(appUrl: string, fallbackUrl: string, espera = 1500) {
  let saiu = false;
  // Se o app abriu, a página vai para segundo plano: aí não usamos o fallback
  const aoEsconder = () => {
    if (document.hidden) saiu = true;
  };
  document.addEventListener('visibilitychange', aoEsconder);
  window.addEventListener('pagehide', aoEsconder);

  window.location.href = appUrl;

  window.setTimeout(() => {
    document.removeEventListener('visibilitychange', aoEsconder);
    window.removeEventListener('pagehide', aoEsconder);
    if (!saiu) window.location.href = fallbackUrl;
  }, espera);
}
