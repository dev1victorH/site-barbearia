import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "Há 26 anos, Paulo e Sonely recebem cada cliente como se fosse da família. Aqui, cada corte é feito com precisão, cuidado e respeito pelo seu estilo, no seu horário, sem pressa e sem espera. Não é só aparência. É como você se sente quando sai pela porta.";

/** Cena 4 · o manifesto acende palavra por palavra conforme a rolagem. */
export function Manifesto() {
  const root = useRef<HTMLDivElement>(null);
  const words = TEXT.split(" ");

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.set("[data-word]", { opacity: 0.42, color: "#8E9099" });
      gsap.to("[data-word]", {
        opacity: 1,
        color: "#131417",
        ease: "none",
        stagger: 0.25,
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
    <div ref={root} className="bg-paper px-6 pt-[14svh] pb-[16svh] text-paper-foreground">
      <div className="mx-auto max-w-4xl">
        <span className="label-caps block text-center text-brand-deep">Nosso manifesto</span>
        <p className="mt-10 text-center font-display text-[1.7rem] leading-[1.18] sm:text-[2.6rem] sm:leading-[1.16] lg:text-5xl">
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
