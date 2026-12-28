import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { cn } from "@/lib/utils";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

gsap.registerPlugin(ScrollTrigger);

/** `id` é o nome do arquivo em public/images/galeria (corte-ID.webp, -640 e -320). */
type Photo = { id: string; alt: string };

/** Fotos reais, no salão de verdade: só recorte e luz, sem fundo trocado e sem pessoas de IA.
 *  A ordem importa: as primeiras são as que aparecem antes do "Ver todas as fotos". */
const photos: Photo[] = [
  { id: "06", alt: "Corte texturizado com mechas e degradê baixo, de perfil" },
  { id: "02", alt: "Corte feminino curto com nuca batida, de perfil" },
  { id: "10", alt: "Corte baixo e barba grisalha desenhada" },
  { id: "01", alt: "Design de sobrancelha finalizado, em close" },
  { id: "14", alt: "Degradê baixo com franja reta, de perfil" },
  { id: "15", alt: "Corte feminino curto com mechas e nuca batida, de lado" },
  { id: "07", alt: "Corte social e barba grisalha aparada, de perfil" },
  { id: "05", alt: "Degradê alto com topo texturizado, de lado" },
  { id: "03", alt: "Corte feminino curto com nuca batida, visto de trás" },
  { id: "04", alt: "Sobrancelha desenhada e alinhada, em close" },
  { id: "13", alt: "Degradê infantil com desenho de risco na lateral" },
  { id: "11", alt: "Barba grisalha finalizada, de frente" },
];

const srcOf = (id: string, size: "" | "-640" | "-320" = "") =>
  `/images/galeria/corte-${id}${size}.webp`;
/** Largura real da miniatura: 3 colunas no celular (px-6 + gap-2) e 4 no computador. */
const TILE_SIZES = "(min-width: 1152px) 268px, (min-width: 768px) 23vw, calc(33vw - 21px)";
/** Quantas fotos aparecem antes do "Ver todas": duas fileiras no celular e no computador. */
const SHORT_MOBILE = 6;
const SHORT_DESKTOP = 8;

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  /** Direção da última troca de foto (-1 anterior, 1 próxima, 0 = acabou de abrir). */
  const [dir, setDir] = useState(0);
  const [expanded, setExpanded] = useState(false);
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
      // Título: contorno → preenchido da esquerda para a direita, letras se aproximando e linha crescendo.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-gal-title]",
            start: "top 88%",
            end: "top 30%",
            scrub: 0.6,
          },
        })
        .fromTo(
          "[data-gal-fill]",
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)" },
          0,
        )
        .fromTo(
          "[data-gal-title]",
          { letterSpacing: "0.06em", y: 40 },
          { letterSpacing: "-0.02em", y: 0 },
          0,
        )
        .fromTo("[data-gal-line]", { scaleX: 0 }, { scaleX: 1 }, 0.4);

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
            batch.flatMap((el) => Array.from(el.querySelectorAll("img"))),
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
    }, root);
    return () => ctx.revert();
  }, []);

  // A página cresce ao abrir todas as fotos: recalcula as animações que vêm depois.
  useEffect(() => {
    if (expanded) ScrollTrigger.refresh();
  }, [expanded]);

  return (
    <section id="galeria" ref={root} className="pb-4 pt-2 sm:pb-24 sm:pt-6">
      <div className="mx-auto max-w-6xl px-6">
        <span className="label-caps block text-center text-brand">Nosso trabalho fala</span>
        {/* Título gigante: o contorno dourado vai sendo preenchido conforme a página rola */}
        <h2
          data-gal-title
          aria-label="Galeria"
          className="relative mt-3 select-none text-center font-display text-[17vw] leading-[0.82] tracking-[-0.02em] md:text-[8rem] lg:text-[9rem]"
        >
          <span
            aria-hidden
            className="block text-transparent [-webkit-text-stroke:1px_rgb(201_164_92/0.6)]"
          >
            Galeria
          </span>
          <span aria-hidden data-gal-fill className="absolute inset-0 block text-foreground">
            Galeria
          </span>
        </h2>
        <span
          data-gal-line
          aria-hidden
          className="mx-auto mt-4 block h-px w-24 bg-brand md:mt-6 md:w-40"
        />

        <div className="mt-7 grid grid-cols-3 gap-2 md:mt-12 md:grid-cols-4 md:gap-5">
          {photos.map((p, i) => (
            <m.button
              key={p.id}
              {...(i < SHORT_DESKTOP ? { "data-reveal": "" } : {})}
              layoutId={`photo-${i}`}
              onClick={() => show(i)}
              aria-label={`Ampliar foto: ${p.alt}`}
              data-cursor="ver"
              className={cn(
                "group relative block aspect-[4/5] w-full overflow-hidden rounded-md",
                !expanded && i >= SHORT_MOBILE && "max-md:hidden",
                !expanded && i >= SHORT_DESKTOP && "md:hidden",
              )}
            >
              <img
                src={srcOf(p.id, "-640")}
                srcSet={`${srcOf(p.id, "-320")} 320w, ${srcOf(p.id, "-640")} 640w`}
                sizes={TILE_SIZES}
                width={640}
                height={800}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </m.button>
          ))}
        </div>
        {!expanded && (
          <div className="mt-6 text-center md:mt-9">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="rounded-full border border-brand/60 px-6 py-3 text-sm font-medium text-brand-soft transition-colors hover:border-brand hover:bg-brand/10"
            >
              Ver todas as fotos ({photos.length})
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {open !== null && (
          <m.div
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
            <m.div
              className="absolute inset-0 bg-black/95"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            {/* Ao abrir, a foto cresce a partir da miniatura; ao trocar, a nova entra deslizando */}
            <m.div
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
              {/* A miniatura (já baixada) fica de fundo enquanto a original carrega,
                  e width/height reservam o tamanho para a animação não pular. */}
              <img
                src={srcOf(photos[open]!.id)}
                alt={photos[open]!.alt}
                width={1000}
                height={1250}
                className="max-h-[78vh] max-w-full object-contain"
                style={{
                  backgroundImage: `url(${srcOf(photos[open]!.id, "-320")})`,
                  backgroundSize: "cover",
                }}
              />
            </m.div>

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
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
