import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealLines } from "./RevealLines";

gsap.registerPlugin(ScrollTrigger);

const blades = [
  { src: "/images/corte-02.webp", alt: "Barba alinhada na navalha" },
  { src: "/images/corte-05.webp", alt: "Corte navalhado em acabamento" },
  { src: "/images/corte-03.webp", alt: "Corte social feito na tesoura" },
];

/** Cena 6 · imagens recortadas no paralelogramo de lâmina entram deslizando da esquerda. */
export function BladeImages() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-blade]", {
        x: -120,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: "top 75%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="bg-background px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <RevealLines
            lines={["Isso não é só um corte."]}
            className="font-display text-4xl leading-[1.05] text-foreground sm:text-5xl"
          />
          <RevealLines
            lines={["É sobre identidade, confiança", "e cuidado."]}
            mutedFrom={1}
            start="top 90%"
            className="max-w-sm text-right font-display text-xl text-muted-foreground sm:text-2xl"
          />
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {blades.map((b) => (
            <div
              key={b.src}
              data-blade
              className="blade-clip aspect-[3/5] overflow-hidden bg-section will-change-transform"
            >
              <img
                src={b.src}
                alt={b.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
          <div data-blade className="blade-clip aspect-[3/5] bg-paper/90 will-change-transform" />
        </div>
      </div>
    </div>
  );
}
