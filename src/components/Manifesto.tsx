import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "Aqui, cada corte é feito com calma, precisão e respeito pelo seu estilo. Não é só aparência. É como você se sente quando sai pela porta.";

/** Cena 4 · o manifesto acende palavra por palavra conforme a rolagem. */
export function Manifesto() {
  const root = useRef<HTMLDivElement>(null);
  const words = TEXT.split(" ");

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.set("[data-word]", { opacity: 0.42, color: "#9A9387" });
      gsap.to("[data-word]", {
        opacity: 1,
        color: "#0E0D0C",
        ease: "none",
        stagger: 0.4,
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 55%",
          scrub: 0.5,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="bg-cream px-6 pt-[14svh] pb-[24svh] text-cream-foreground">
      <div className="mx-auto max-w-4xl">
        <span className="label-caps block text-center text-copper">Nosso manifesto</span>
        <p className="mt-10 text-center font-display text-3xl leading-[1.15] sm:text-5xl sm:leading-[1.15]">
          {words.map((w, i) => (
            <span key={`${w}-${i}`} data-word className="inline-block" style={{ opacity: 0.42 }}>
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
