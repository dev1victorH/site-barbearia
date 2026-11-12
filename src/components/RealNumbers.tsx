import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealLines } from "./RevealLines";

gsap.registerPlugin(ScrollTrigger);

/** Só fatos confirmados pela barbearia. Não acrescentar número sem confirmação. */
const numbers = [
  {
    value: 26,
    label: "anos de profissão",
    text: "Paulo e Sonely começaram na cozinha de casa e nunca mais pararam.",
  },
  {
    value: 13,
    label: "anos na Galeria Central",
    text: "No mesmo endereço, no Centro, construindo histórias e amizades.",
  },
  {
    value: 4,
    label: "profissionais",
    text: "Paulo, Sol, Malcon e Matheus, cada um com a sua especialidade.",
  },
];

/**
 * Cena 6 · no lugar das imagens em lâmina: três números reais da barbearia, gigantes
 * em dourado, que contam do zero quando entram na tela. O HTML já sai com o valor final
 * (sem JS ou com prefers-reduced-motion o número aparece pronto). Só texto, opacity e
 * transform: leve no celular.
 */
export function RealNumbers() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-number]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: "[data-numbers]", start: "top 78%", once: true },
      });
      tl.from(items, { opacity: 0, y: 28, duration: 0.7, ease: "power3.out", stagger: 0.14 }, 0);
      tl.from(
        "[data-number-rule]",
        { scaleX: 0, duration: 0.9, ease: "power3.inOut", stagger: 0.14 },
        0,
      );
      items.forEach((item, i) => {
        const out = item.querySelector<HTMLElement>("[data-count]");
        if (!out) return;
        const end = Number(out.dataset["count"]);
        const counter = { n: 0 };
        out.textContent = "0";
        tl.to(
          counter,
          {
            n: end,
            duration: 1.4,
            ease: "power2.out",
            onUpdate: () => {
              out.textContent = String(Math.round(counter.n));
            },
          },
          i * 0.14,
        );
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
            className="max-w-sm font-display text-xl text-muted-foreground sm:text-right sm:text-2xl"
          />
        </div>

        <ul
          data-numbers
          className="mt-14 grid grid-cols-1 gap-12 sm:mt-20 sm:grid-cols-3 sm:gap-10"
        >
          {numbers.map((n) => (
            <li key={n.label} data-number>
              <span
                aria-hidden
                data-count={n.value}
                className="block font-display [font-variant-numeric:lining-nums_tabular-nums] text-[30vw] leading-[0.85] text-brand sm:text-[13vw] lg:text-[10.5rem]"
              >
                {n.value}
              </span>
              <span
                data-number-rule
                aria-hidden
                className="mt-4 block h-px w-full origin-left bg-brand/50"
              />
              <p className="label-caps mt-5 text-foreground">
                <span className="sr-only">{n.value} </span>
                {n.label}
              </p>
              <p className="mt-3 max-w-xs leading-relaxed text-muted-foreground">{n.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
