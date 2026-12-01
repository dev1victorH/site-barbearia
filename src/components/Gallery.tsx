import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

gsap.registerPlugin(ScrollTrigger);

/** `ai`: cliente criado por IA para mostrar um corte que a casa faz (nota discreta "ilustração do corte" só na foto ampliada). */
type Photo = { src: string; alt: string; ai?: boolean };
/** Um bloco da colagem: uma foto ou uma pilha de fotos do mesmo cliente. */
type Tile = { photos: Photo[]; cls: string; speed: number };

const g = (n: string) => `/images/galeria-real/foto-${n}.webp`;

/** Versões menores (500 e 800 px) geradas a partir da original de 1200 px, para o
 *  celular não baixar a foto inteira numa miniatura. A ampliada continua na original. */
const srcSetOf = (src: string) =>
  `${src.replace(".webp", "-500.webp")} 500w, ${src.replace(".webp", "-800.webp")} 800w, ${src} 1200w`;
/** Largura real da miniatura: 2 colunas no celular (px-6 + gap-x-5), até ~5/12 de 1152 px no computador. */
/** Fotos quadradas (as demais são 4:5). */
const SQUARE = new Set([g("01"), g("04")]);
const TILE_SIZES = "(min-width: 1152px) 460px, (min-width: 768px) 40vw, calc(50vw - 34px)";

/** Colagem assimétrica com fotos reais tratadas. Fotos do mesmo cliente ficam
 *  empilhadas e a de trás vem para a frente conforme a página rola. */
const tiles: Tile[] = [
  {
    photos: [
      { src: g("06"), alt: "Corte texturizado com mechas e degradê baixo, de perfil na cadeira" },
    ],
    cls: "md:col-span-5 aspect-[4/5]",
    speed: 0.94,
  },
  {
    photos: [{ src: g("14"), alt: "Degradê baixo com franja reta, de perfil" }],
    cls: "md:col-span-4 md:col-start-8 md:mt-32 aspect-[4/5]",
    speed: 1.06,
  },
  {
    photos: [
      { src: g("01"), alt: "Design de sobrancelha finalizado, em close" },
      { src: g("04"), alt: "Sobrancelha desenhada e alinhada, em close" },
    ],
    cls: "md:col-span-3 md:col-start-2 md:mt-16 aspect-square",
    speed: 1.02,
  },
  {
    photos: [
      { src: g("02"), alt: "Corte feminino curto com nuca batida, de perfil" },
      { src: g("03"), alt: "O mesmo corte feminino curto, vista de trás" },
    ],
    cls: "md:col-span-3 md:col-start-6 md:mt-4 aspect-[4/5]",
    speed: 0.96,
  },
  {
    photos: [
      {
        src: g("16"),
        alt: "Topo crespo com cachos definidos, degradê e barba alinhada, de perfil",
        ai: true,
      },
    ],
    cls: "md:col-span-3 md:col-start-10 md:-mt-8 aspect-[4/5]",
    speed: 1.06,
  },
  {
    photos: [
      { src: g("07"), alt: "Corte social e barba grisalha aparada, de perfil" },
      { src: g("11"), alt: "O mesmo cliente de frente, com a barba grisalha finalizada" },
    ],
    cls: "md:col-span-4 md:col-start-1 md:mt-12 aspect-[4/5]",
    speed: 0.97,
  },
  {
    photos: [{ src: g("05"), alt: "Degradê alto com topo texturizado, de lado na cadeira" }],
    cls: "md:col-span-3 md:col-start-6 md:mt-28 aspect-[4/5]",
    speed: 1.04,
  },
  {
    photos: [{ src: g("10"), alt: "Corte baixo e barba grisalha desenhada, de frente" }],
    cls: "md:col-span-3 md:col-start-10 md:mt-6 aspect-[4/5]",
    speed: 0.98,
  },
  {
    photos: [
      { src: g("13"), alt: "Degradê infantil com desenho de risco na lateral, vista de trás" },
    ],
    cls: "md:col-span-3 md:col-start-1 md:mt-16 aspect-[4/5]",
    speed: 1.04,
  },
  {
    photos: [
      { src: g("17"), alt: "Crespo curto arredondado com degradê na lateral, de perfil", ai: true },
    ],
    cls: "md:col-span-4 md:col-start-5 md:mt-28 aspect-[4/5]",
    speed: 0.95,
  },
  {
    photos: [{ src: g("15"), alt: "Corte feminino curto com mechas e nuca batida, de lado" }],
    cls: "md:col-span-3 md:col-start-10 md:mt-4 aspect-[4/5]",
    speed: 1.05,
  },
];

/** Lista plana usada pela foto ampliada (setas passam por todas, inclusive as de trás das pilhas). */
const photos: Photo[] = tiles.flatMap((t) => t.photos);
/** Índice, na lista plana, da primeira foto de cada bloco. */
const firstIndex = tiles.map((_, i) => tiles.slice(0, i).reduce((n, t) => n + t.photos.length, 0));
/** No celular as fotos de IA ficam de fora para a galeria ficar mais curta. */
const isAiTile = (t: Tile) => t.photos.every((p) => p.ai);
/** Posição de cada bloco entre os que aparecem no celular (para o desencontro das 2 colunas). */
const mobileIndex = tiles.map((_, i) => tiles.slice(0, i).filter((t) => !isAiTile(t)).length);
const isMobile = () => window.matchMedia("(max-width: 767px)").matches;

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
    setOpen((i) => {
      if (i === null) return i;
      // no celular as setas pulam as fotos de IA, que não aparecem na colagem
      const skipAi = isMobile();
      let next = i;
      do next = (next + d + photos.length) % photos.length;
      while (skipAi && photos[next]!.ai && next !== i);
      return next;
    });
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

      // Pilhas: conforme a página rola, a foto da frente sobe como uma folha virada
      // e a de trás (inclinada, espiando) se endireita e assume o lugar.
      // A primeira foto fica parada a maior parte do trajeto (HOLD) para dar tempo de ver.
      const HOLD = 0.8;
      const FLIP = 0.5;
      const swapAt = (HOLD + FLIP / 2) / (HOLD + FLIP);
      gsap.utils.toArray<HTMLElement>("[data-stack]").forEach((stack) => {
        const front = stack.querySelector<HTMLElement>("[data-layer='0']");
        const back = stack.querySelector<HTMLElement>("[data-layer='1']");
        const count = stack.querySelector<HTMLElement>("[data-count]");
        if (!front || !back) return;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: stack,
              start: "top 85%",
              end: "bottom 35%",
              scrub: 0.6,
              onUpdate: (st) => {
                const top = st.progress > swapAt ? "1" : "0";
                if (stack.dataset["top"] !== top) {
                  stack.dataset["top"] = top;
                  if (count) count.textContent = `${Number(top) + 1} / 2`;
                }
              },
            },
          })
          .to({}, { duration: HOLD }, 0)
          .fromTo(
            front,
            { clipPath: "inset(0% 0% 0% 0% round 6px)", yPercent: 0, rotate: 0 },
            {
              clipPath: "inset(0% 0% 100% 0% round 6px)",
              yPercent: -6,
              rotate: -2,
              ease: "power2.inOut",
              duration: FLIP,
            },
            HOLD,
          )
          .fromTo(
            back,
            { rotate: 3, xPercent: 3, yPercent: -2, scale: 0.95, filter: "brightness(0.55)" },
            {
              rotate: 0,
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              filter: "brightness(1)",
              ease: "power2.inOut",
              duration: FLIP,
            },
            HOLD,
          );
      });

      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const s = Number(el.dataset["speed"] ?? 1);
        const dist = (s - 1) * -400;
        gsap.fromTo(
          el,
          { y: -dist / 2 },
          {
            y: dist / 2,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="galeria" ref={root} className="pb-20 pt-4 sm:pb-24 sm:pt-6">
      <div className="mx-auto max-w-6xl px-6">
        <span className="label-caps block text-center text-brand">Nosso trabalho fala</span>
        {/* Título gigante: o contorno dourado vai sendo preenchido conforme a página rola */}
        <h2
          data-gal-title
          aria-label="Galeria"
          className="relative mt-3 select-none text-center font-display text-[26vw] leading-[0.82] tracking-[-0.02em] md:text-[12rem] lg:text-[14rem]"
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
        <span data-gal-line aria-hidden className="mx-auto mt-6 block h-px w-40 bg-brand" />

        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-12 md:gap-x-8 md:gap-y-10">
          {tiles.map((t, i) => {
            const stacked = t.photos.length > 1;
            const first = firstIndex[i]!;
            return (
              <div
                key={t.photos[0]!.src}
                data-speed={t.speed}
                className={`${t.cls} ${isAiTile(t) ? "max-md:hidden" : mobileIndex[i]! % 2 ? "max-md:mt-10" : ""} will-change-transform`}
              >
                <m.button
                  data-reveal
                  {...(stacked ? { "data-stack": "" } : {})}
                  layoutId={`photo-${first}`}
                  onClick={(e) => {
                    // na pilha, abre a foto que está na frente naquele momento
                    const top = Number(e.currentTarget.dataset["top"] ?? 0);
                    show(first + (stacked ? top : 0));
                  }}
                  className={`group relative block h-full w-full rounded-md ${stacked ? "" : "overflow-hidden"}`}
                  aria-label={
                    stacked
                      ? `Ampliar fotos (${t.photos.length}): ${t.photos[0]!.alt}`
                      : `Ampliar foto: ${t.photos[0]!.alt}`
                  }
                  data-cursor="ver"
                >
                  {stacked ? (
                    <>
                      {/* de trás para a frente: a camada 1 fica atrás, inclinada, espiando */}
                      {[...t.photos.keys()].reverse().map((k) => (
                        <span
                          key={k}
                          data-layer={k}
                          className="absolute inset-0 overflow-hidden rounded-md shadow-[0_18px_40px_-18px_rgb(0_0_0/0.8)] will-change-transform"
                          style={
                            k === 1
                              ? {
                                  transform: "rotate(3deg) translate(3%, -2%) scale(0.95)",
                                  filter: "brightness(0.55)",
                                }
                              : undefined
                          }
                        >
                          <img
                            src={t.photos[k]!.src}
                            srcSet={srcSetOf(t.photos[k]!.src)}
                            sizes={TILE_SIZES}
                            alt={t.photos[k]!.alt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </span>
                      ))}
                      <span
                        data-count
                        aria-hidden
                        className="price-num pointer-events-none absolute bottom-3 right-3 z-10 rounded-full border border-brand/50 bg-black/55 px-2.5 py-1 text-[11px] text-brand-soft backdrop-blur-sm"
                      >
                        1 / 2
                      </span>
                    </>
                  ) : (
                    <img
                      src={t.photos[0]!.src}
                      srcSet={srcSetOf(t.photos[0]!.src)}
                      sizes={TILE_SIZES}
                      alt={t.photos[0]!.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </m.button>
              </div>
            );
          })}
        </div>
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
                src={photos[open]!.src}
                alt={photos[open]!.alt}
                width={1200}
                height={SQUARE.has(photos[open]!.src) ? 1200 : 1500}
                className="max-h-[78vh] max-w-full object-contain"
                style={{
                  backgroundImage: `url(${photos[open]!.src.replace(".webp", "-500.webp")})`,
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
              {photos[open]!.ai && (
                <span className="mt-1 block text-[10px] text-paper/35">ilustração do corte</span>
              )}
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
