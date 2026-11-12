import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Mesmos valores de .tone-zone[data-zone-tone=…] em styles.css (manter os dois iguais). */
const TONES: Record<string, Record<string, string>> = {
  graphite: {
    "--background": "#131417",
    "--foreground": "#f4f4f6",
    "--muted-foreground": "#9a9ca6",
    "--border": "rgba(201, 164, 92, 0.22)",
    "--card": "#1c1d21",
    "--section": "#1c1d21",
  },
  light: {
    "--background": "#efeff2",
    "--foreground": "#1b1c20",
    "--muted-foreground": "#5e606a",
    "--border": "rgba(122, 92, 34, 0.26)",
    "--card": "#e3e3e9",
    "--section": "#e3e3e9",
  },
  deep: {
    "--background": "#0d0d0f",
    "--foreground": "#f4f4f6",
    "--muted-foreground": "#a3a5ad",
    "--border": "rgba(201, 164, 92, 0.24)",
    "--card": "#18181b",
    "--section": "#18181b",
  },
};

/**
 * Faixa da página cujo fundo muda de cor conforme o bloco [data-tone] visível.
 * A cor vai mudando junto com a rolagem (um degradê ao longo de ~60% da tela), em vez
 * de trocar de uma vez quando o bloco cruza a linha. Com movimento reduzido, a troca
 * continua sendo a transição curta do CSS (0,6s).
 */
export function ToneZone({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = ref.current;
    if (!zone) return;
    const blocks = Array.from(zone.querySelectorAll<HTMLElement>("[data-tone]"));
    const toneOf = (el: HTMLElement) => el.dataset["tone"] ?? "graphite";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduce) {
        blocks.forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => {
              if (self.isActive) zone.dataset["zoneTone"] = toneOf(el);
            },
          });
        });
        return;
      }

      // a rolagem controla a cor: a transição do CSS atrasaria cada quadro
      zone.style.transition = "none";
      blocks.forEach((el, i) => {
        const prev = blocks[i - 1];
        if (!prev) return;
        const from = toneOf(prev);
        const to = toneOf(el);
        if (from === to || !TONES[from] || !TONES[to]) return;
        gsap.fromTo(zone, TONES[from], {
          ...TONES[to],
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "top 30%",
            scrub: true,
            // o atributo segue o tom dominante (usado, por ex., na cor do foco)
            onUpdate: (self) => {
              zone.dataset["zoneTone"] = self.progress < 0.5 ? from : to;
            },
            onLeave: () => (zone.dataset["zoneTone"] = to),
            onLeaveBack: () => (zone.dataset["zoneTone"] = from),
          },
        });
      });
    }, zone);
    return () => {
      ctx.revert();
      zone.style.transition = "";
    };
  }, []);

  return (
    <div ref={ref} className="tone-zone" data-zone-tone="graphite">
      {children}
    </div>
  );
}
