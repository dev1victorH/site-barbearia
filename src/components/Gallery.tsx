import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const photos = [
  { src: "/images/corte-01.webp", alt: "Corte degradê finalizado" },
  { src: "/images/corte-02.webp", alt: "Barba alinhada na navalha" },
  { src: "/images/corte-03.webp", alt: "Corte social na tesoura" },
  { src: "/images/corte-04.webp", alt: "Detalhe de pigmentação" },
  { src: "/images/corte-05.webp", alt: "Corte navalhado" },
  { src: "/images/corte-06.webp", alt: "Acabamento de barba" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <section id="galeria" className="bg-section py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <span className="label-caps block text-center text-gold">Nosso trabalho fala</span>
        <h2 className="mt-4 text-center font-display text-4xl sm:text-5xl">Galeria</h2>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {photos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setOpen(i)}
              className="group blade-clip aspect-[4/5] overflow-hidden"
              aria-label={`Ampliar foto: ${p.alt}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        {/* Espaço reservado para avaliações reais do Google */}
        <div className="mt-16 rounded-xl border border-dashed border-border p-8 text-center">
          <span className="label-caps text-muted-foreground">Avaliações do Google</span>
          <p className="mt-3 text-sm text-muted-foreground">
            Em breve, depoimentos reais dos nossos clientes aqui.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={photos[open]!.alt}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.img
              src={photos[open]!.src}
              alt={photos[open]!.alt}
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            />
            <button
              onClick={close}
              aria-label="Fechar foto ampliada"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
