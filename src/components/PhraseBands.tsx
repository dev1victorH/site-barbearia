import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scissors } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/** Uma frase por faixa, para ler fácil: em cima "Alto padrão", embaixo "Atendimento sem demora". */
function Row({ text, times, outline = false }: { text: string; times: number; outline?: boolean }) {
  // repetida o bastante para a faixa ficar cheia durante todo o deslocamento
  const items = Array.from({ length: times }, () => text);
  return (
    <div
      className={`flex w-max items-center gap-[0.35em] whitespace-nowrap font-display uppercase leading-[0.95] ${
        outline ? "text-brand-deep" : "text-paper-foreground"
      }`}
    >
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-[0.35em]">
          {t}
          <Scissors
            strokeWidth={1.25}
            className={`h-[0.5em] w-[0.5em] shrink-0 ${outline ? "text-brand-deep" : "text-brand"}`}
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Cena 5 · no lugar da foto que expandia: a frase em duas faixas gigantes que correm
 * em sentidos opostos conforme a rolagem: "Alto padrão" grande em cima e
 * "Atendimento sem demora" menor, em dourado, cabendo inteiro na tela para ler fácil.
 * Só transform: leve até em celular fraco.
 */
export function PhraseBands() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 };
      gsap.fromTo(
        "[data-band-a]",
        { xPercent: -5 },
        { xPercent: -25, ease: "none", scrollTrigger: st },
      );
      gsap.fromTo(
        "[data-band-b]",
        { xPercent: -25 },
        { xPercent: -5, ease: "none", scrollTrigger: st },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="overflow-hidden bg-paper pb-[16svh] pt-[2svh]">
      <h2 className="sr-only">Alto padrão. Atendimento sem demora.</h2>
      <div aria-hidden className="flex flex-col gap-[3vw]">
        <div
          data-band-a
          className="w-max text-[17vw] md:text-[10vw] will-change-transform"
          style={{ transform: "translateX(-5%)" }}
        >
          <Row text="Alto padrão" times={8} />
        </div>
        <div
          data-band-b
          className="w-max text-[7.5vw] md:text-[5.2vw] will-change-transform"
          style={{ transform: "translateX(-25%)" }}
        >
          <Row text="Atendimento sem demora" times={4} outline />
        </div>
      </div>
    </section>
  );
}
