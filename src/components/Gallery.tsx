import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Colagem assimétrica: posição, proporção e velocidade de cada foto. */
const photos = [
  { src: "/images/galeria-01.webp", alt: "Degradê baixo finalizado, vista de trás e lateral", cls: "md:col-span-5 aspect-[4/5]", speed: 0.85 },
  { src: "/images/galeria-02.webp", alt: "Barba cheia alinhada na navalha, de perfil", cls: "md:col-span-4 md:col-start-8 md:mt-32 aspect-[3/4]", speed: 1.15 },
  { src: "/images/galeria-03.webp", alt: "Corte social feito na tesoura, de perfil", cls: "md:col-span-3 md:col-start-2 md:-mt-10 aspect-square", speed: 1.05 },
  { src: "/images/galeria-04.webp", alt: "Cabelo crespo com degradê e risco desenhado na lateral", cls: "md:col-span-4 md:col-start-6 md:mt-16 aspect-[4/5]", speed: 0.9 },
  { src: "/images/galeria-05.webp", alt: "Corte navalhado com topo texturizado, vista de trás", cls: "md:col-span-3 md:col-start-10 md:-mt-24 aspect-[3/4]", speed: 1.2 },
  { src: "/images/galeria-06.webp", alt: "Cliente na cadeira vendo o corte e a barba finalizados no espelho", cls: "md:col-span-6 md:col-start-3 md:mt-10 aspect-[16/10]", speed: 0.8 },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const s = Number(el.dataset["speed"] ?? 1);
        const dist = (s - 1) * -400;
        gsap.fromTo(el, { y: -dist / 2 }, {
          y: dist / 2,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="galeria" ref={root} className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <span className="label-caps block text-center text-brand">Nosso trabalho fala</span>
        <h2 className="mt-4 text-center font-display text-4xl sm:text-6xl">Galeria</h2>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          {photos.map((p, i) => (
            <div key={p.src} data-speed={p.speed} className={`${p.cls} ${i % 2 ? "mt-10 md:mt-0" : ""} will-change-transform`}>
              <motion.button
                layoutId={`photo-${i}`}
                onClick={() => setOpen(i)}
                className="group block h-full w-full overflow-hidden rounded-md"
                aria-label={`Ampliar foto: ${p.alt}`}
                data-cursor="ver"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.button>
            </div>
          ))}
        </div>

        {/* Espaço reservado para avaliações reais do Google */}
        <div className="mt-24 rounded-xl border border-dashed border-border p-8 text-center">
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
            className="fixed inset-0 z-[100] flex items-center justify-center p-6"
            onClick={close}
          >
            <motion.div
              className="absolute inset-0 bg-black/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              layoutId={`photo-${open}`}
              className="relative overflow-hidden rounded-md"
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <img src={photos[open]!.src} alt={photos[open]!.alt} className="max-h-[85vh] max-w-full object-contain" />
            </motion.div>
            <button
              onClick={close}
              aria-label="Fechar foto ampliada"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-paper/40 text-paper transition-colors hover:border-brand hover:text-brand"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
