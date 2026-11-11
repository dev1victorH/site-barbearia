import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { BOOKING_URL, WHATSAPP_URL } from "@/data/services";
import { openExternal } from "@/lib/open-external";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Atalhos fixos, que aparecem depois que o hero sai da tela.
 * Celular: barra no rodapé com "Agendar horário" e WhatsApp, sempre ao alcance do polegar.
 * Ela some perto do fim da página e enquanto o convite final (que tem os mesmos botões) está na tela.
 * Computador: botão redondo de WhatsApp no canto.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  /** Uma seção que já mostra os mesmos botões está na tela: a barra sai para não repetir. */
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-hide-mobile-bar]");
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setCovered(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;
      setVisible(window.scrollY > vh * 0.8);
      setNearEnd(window.scrollY + vh > document.documentElement.scrollHeight - vh * 0.9);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {visible && !nearEnd && !covered && (
          <motion.div
            key="barra-celular"
            className="fixed inset-x-0 bottom-0 z-50 border-t border-brand/25 bg-[#131417]/92 px-4 pt-3 backdrop-blur-md md:hidden"
            style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
          >
            <div className="flex items-center gap-3">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => openExternal(e, BOOKING_URL)}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium tracking-wide text-primary-foreground active:scale-[0.98]"
              >
                <Calendar className="h-4.5 w-4.5" /> Agendar horário
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => openExternal(e, WHATSAPP_URL)}
                aria-label="Falar no WhatsApp"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-brand/60 text-brand-soft active:scale-[0.96]"
              >
                <WhatsAppIcon className="h-5.5 w-5.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visible && (
          <motion.a
            key="whatsapp-computador"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => openExternal(e, WHATSAPP_URL)}
            aria-label="Falar no WhatsApp"
            className="btn-shine fixed bottom-5 right-5 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl md:flex"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <WhatsAppIcon className="h-6 w-6" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
