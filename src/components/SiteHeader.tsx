import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { BOOKING_URL } from "@/data/services";
import { openExternal } from "@/lib/open-external";

const links = [
  { label: "Barbeiros", href: "#barbeiros" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Nossa história", href: "/historia" },
  { label: "Como chegar", href: "#como-chegar" },
];

/**
 * Menu do computador: aparece depois que o hero sai da tela e fica no topo,
 * para chegar a qualquer seção ou agendar sem rolar a página inteira.
 * No celular esse papel é da barra de agendamento no rodapé.
 */
export function SiteHeader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          className="fixed inset-x-0 top-0 z-[60] hidden border-b border-brand/20 bg-[#131417]/88 text-[#f4f4f6] backdrop-blur-md md:block"
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ type: "spring", stiffness: 380, damping: 38 }}
        >
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
            <a href="#inicio" aria-label="Voltar ao topo" className="flex items-center gap-3">
              <img
                src="/brand/logo-ps.svg"
                alt=""
                width={532}
                height={497}
                className="h-9 w-auto"
              />
              <span className="font-display text-lg tracking-[0.14em]">PAULO &amp; SONELY</span>
            </a>
            <nav aria-label="Principal" className="flex items-center gap-8">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="group relative text-sm text-[#f4f4f6]/75 transition-colors hover:text-brand-soft"
                >
                  {l.href === "/historia" ? (
                    <span className="gold-shimmer font-medium">{l.label}</span>
                  ) : (
                    l.label
                  )}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => openExternal(e, BOOKING_URL)}
                className="btn-shine inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium tracking-wide text-primary-foreground hover:bg-brand-soft"
              >
                <Calendar className="h-4 w-4" /> Agendar horário
              </a>
            </nav>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
