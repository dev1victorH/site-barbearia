import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealLines } from "./RevealLines";

gsap.registerPlugin(ScrollTrigger);

/** Cena 5 · a foto começa como cartão pequeno no centro e expande até a tela inteira. */
export function ExpandImage() {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const caption = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const cardEl = card.current;
    if (!el || !cardEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.height = "auto";
      cardEl.style.clipPath = "inset(0% 0% round 0px)";
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      tl.to(cardEl, { clipPath: "inset(0% 0% round 0px)", duration: 0.7 }, 0)
        .fromTo(
          img.current,
          { scale: 1.28, yPercent: -6 },
          { scale: 1.04, yPercent: 4, duration: 0.7 },
          0,
        )
        .to(caption.current, { opacity: 0, y: -30, duration: 0.28 }, 0.22);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative h-[150svh] md:h-[185svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-paper">
        <div
          ref={card}
          className="absolute inset-0 overflow-hidden will-change-[clip-path]"
          style={{ clipPath: "inset(30% 25% round 16px)" }}
        >
          <img
            ref={img}
            src="/images/cena-alto-padrao.webp"
            alt="Tesoura, navalha, pente e pincel arrumados sobre a bancada de madeira da barbearia"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[80%_65%] will-change-transform md:object-center"
          />
          <div className="absolute inset-0 bg-background/20" />
        </div>

        <div
          ref={caption}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center mix-blend-difference will-change-[opacity,transform]"
        >
          <RevealLines
            lines={["Alto padrão.", "Atendimento sem demora."]}
            mutedFrom={1}
            className="font-display text-4xl leading-[1.05] text-white sm:text-6xl"
          />
        </div>
      </div>
    </div>
  );
}
