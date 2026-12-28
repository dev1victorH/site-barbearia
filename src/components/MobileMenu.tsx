import { useEffect, useRef } from "react";
import { Calendar, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/nav";
import { BOOKING_URL } from "@/data/services";
import { openExternal } from "@/lib/open-external";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

/**
 * Menu do celular (no computador quem navega é o SiteHeader).
 * Usa <dialog> nativo: o foco fica preso dentro, Esc e o botão voltar do Android fecham.
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // Girou o aparelho ou alargou a janela com o menu aberto: ele fecha junto com o botão.
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && dialog.current?.open && close();
    wide.addEventListener("change", onWide);
    return () => {
      wide.removeEventListener("change", onWide);
      unlockScroll();
    };
  }, []);

  const open = () => {
    dialog.current?.showModal();
    lockScroll();
  };
  // Destrava na hora (o evento "close" é assíncrono): o link clicado precisa rolar em seguida.
  const close = () => {
    dialog.current?.close();
    unlockScroll();
  };

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={open}
        aria-label="Abrir menu"
        aria-haspopup="dialog"
        className="fixed right-4 top-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-brand/40 bg-[#131417]/90 text-brand-soft active:scale-95"
      >
        <Menu className="h-5 w-5" />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={unlockScroll}
        className="mobile-menu m-0 h-dvh max-h-none w-full max-w-none bg-[#131417] text-[#f4f4f6]"
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-4">
          <button
            type="button"
            onClick={close}
            aria-label="Fechar menu"
            className="-mr-2 flex h-12 w-12 shrink-0 items-center justify-center self-end rounded-full border border-brand/40 text-brand-soft active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
          <nav aria-label="Principal" className="my-auto py-6">
            <ul className="divide-y divide-white/10">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={close}
                    className="block py-4 font-display text-3xl active:text-brand-soft"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => openExternal(e, BOOKING_URL)}
            className="flex h-14 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary font-medium tracking-wide text-primary-foreground active:scale-[0.98]"
          >
            <Calendar className="h-5 w-5" /> Agendar horário
          </a>
        </div>
      </dialog>
    </div>
  );
}
