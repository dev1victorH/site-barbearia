import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { RevealLines } from "./RevealLines";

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
  /** Direção da última troca de foto (-1 anterior, 1 próxima, 0 = acabou de abrir). */
  const [dir, setDir] = useState(0);
  const touchX = useRef<number | null>(null);
  const root = useRef<HTMLElement>(null);

  const show = useCallback((i: number) => {
    setDir(0);
    setOpen(i);
  }, []);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: 1 | -1) => {
    setDir(d);
    setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length));
  }, []);

  // Com a foto aberta: Esc fecha, setas trocam e a página de trás não rola.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  const isOpen = open !== null;
  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    return () => unlockScroll();
  }, [isOpen]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const ctx = gsap.context(() => {
      // Entrada em "corte de navalha": uma diagonal varre cada foto e ela assenta com leve zoom.
      const hidden = "polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)";
      gsap.set("[data-reveal]", { clipPath: hidden });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { clipPath: hidden },
            {
              clipPath: "polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)",
              duration: 1.1,
              ease: "power3.inOut",
              stagger: 0.14,
              // libera o recorte no fim para não atrapalhar a ampliação da foto
              clearProps: "clipPath",
            },
          );
          gsap.fromTo(
            batch.map((el) => el.querySelector("img")),
            // sem a transição de hover do CSS durante a entrada, senão o zoom fica arrastado
            { scale: 1.22, transition: "none" },
            {
              scale: 1,
              duration: 1.5,
              ease: "power3.out",
              stagger: 0.14,
              clearProps: "transform,transition",
            },
          );
        },
      });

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
        <RevealLines
          lines={["Galeria"]}
          className="mt-4 text-center font-display text-4xl sm:text-6xl"
        />

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          {photos.map((p, i) => (
            <div key={p.src} data-speed={p.speed} className={`${p.cls} ${i % 2 ? "mt-10 md:mt-0" : ""} will-change-transform`}>
              <motion.button
                data-reveal
                layoutId={`photo-${i}`}
                onClick={() => show(i)}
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

      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={photos[open]!.alt}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6"
            onClick={close}
            onTouchStart={(e) => {
              touchX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const start = touchX.current;
              touchX.current = null;
              const end = e.changedTouches[0]?.clientX;
              if (start === null || end === undefined) return;
              // deslizar o dedo para os lados troca de foto
              if (Math.abs(end - start) > 48) step(end < start ? 1 : -1);
            }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="absolute inset-0 bg-black/95"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            {/* Ao abrir, a foto cresce a partir da miniatura; ao trocar, a nova entra deslizando */}
            <motion.div
              key={open}
              {...(dir === 0 ? { layoutId: `photo-${open}` } : {})}
              initial={dir === 0 ? false : { opacity: 0, x: dir * 48 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative overflow-hidden rounded-md"
              transition={
                dir === 0
                  ? { type: "spring", stiffness: 260, damping: 30 }
                  : { duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }
              }
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[open]!.src}
                alt={photos[open]!.alt}
                className="max-h-[78vh] max-w-full object-contain"
              />
            </motion.div>

            <p
              aria-live="polite"
              className="pointer-events-none absolute inset-x-16 bottom-5 text-center text-xs text-paper/70 md:bottom-6 md:text-sm"
            >
              <span className="price-num text-brand-soft">
                {open + 1} / {photos.length}
              </span>
              <span className="mt-1 hidden md:block">{photos[open]!.alt}</span>
            </p>

            {(
              [
                { d: -1, label: "Foto anterior", Icon: ChevronLeft, side: "left-3 md:left-6" },
                { d: 1, label: "Próxima foto", Icon: ChevronRight, side: "right-3 md:right-6" },
              ] as const
            ).map(({ d, label, Icon, side }) => (
              <button
                key={label}
                onClick={(e) => {
                  e.stopPropagation();
                  step(d);
                }}
                aria-label={label}
                className={`absolute bottom-3 ${side} flex h-11 w-11 items-center justify-center rounded-full border border-paper/40 bg-black/40 text-paper transition-colors hover:border-brand hover:text-brand md:bottom-auto md:top-1/2 md:-translate-y-1/2`}
              >
                <Icon className="h-5 w-5" />
              </button>
            ))}

            <button
              onClick={close}
              aria-label="Fechar foto ampliada"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-paper/40 bg-black/40 text-paper transition-colors hover:border-brand hover:text-brand"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
