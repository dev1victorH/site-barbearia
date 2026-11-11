import type { MouseEvent } from "react";

/**
 * Abre um link externo (ex.: WhatsApp) numa nova aba e, se o navegador ou um
 * iframe bloquear a nova aba, abre na mesma aba para o clique nunca "não fazer nada".
 */
export function openExternal(e: MouseEvent<HTMLAnchorElement>, href: string) {
  // Ctrl/Cmd/Shift/botão do meio: deixa o navegador decidir.
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    return;
  e.preventDefault();
  const win = window.open(href, "_blank");
  if (win) {
    win.opener = null;
    return;
  }
  try {
    (window.top ?? window).location.href = href;
  } catch {
    window.location.href = href;
  }
}
