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
 * O fundo vai mudando junto com a rolagem (um degradê ao longo de ~60% da tela):
 * cada tom é uma camada de cor lisa presa atrás do conteúdo, e a rolagem só mexe na
 * opacidade dela (trabalho da placa de vídeo, sem repintar a página). As cores do
 * texto trocam no meio do caminho, com a transição curta do CSS (0,6s).
 * Antes as seis variáveis de cor eram animadas a cada quadro na faixa inteira, o que
 * obrigava o navegador a recalcular e repintar tudo o que estava na tela: era a
 * travada na entrada de "Muito além da tesoura" e de "Como agendar".
 * Com movimento reduzido, a troca é só a transição do CSS.
 */
export function ToneZone({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = ref.current;
    const back = backdrop.current;
    if (!zone || !back) return;
    const blocks = Array.from(zone.querySelectorAll<HTMLElement>("[data-tone]"));
    const toneOf = (el: HTMLElement) => el.dataset["tone"] ?? "graphite";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      const ctx = gsap.context(() => {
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
      }, zone);
      return () => ctx.revert();
    }

    // uma camada por bloco, empilhadas na ordem: a de cima cobre as anteriores
    const layers = blocks.map((el, i) => {
      const layer = document.createElement("div");
      layer.className = "absolute inset-0 will-change-[opacity]";
      layer.style.backgroundColor = TONES[toneOf(el)]?.["--background"] ?? "";
      layer.style.opacity = i === 0 ? "1" : "0";
      back.appendChild(layer);
      return layer;
    });
    back.hidden = false;
    // o fundo passa a vir das camadas; o da faixa fica transparente
    zone.style.backgroundColor = "transparent";

    const ctx = gsap.context(() => {
      blocks.forEach((el, i) => {
        const prev = blocks[i - 1];
        const layer = layers[i];
        if (!prev || !layer) return;
        const from = toneOf(prev);
        const to = toneOf(el);
        if (from === to) {
          layer.remove();
          return;
        }
        gsap.fromTo(
          layer,
          { opacity: 0 },
          {
            opacity: 1,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "top 30%",
              scrub: true,
              // o texto troca de cor quando o fundo já passou da metade
              onUpdate: (self) => {
                const tone = self.progress < 0.5 ? from : to;
                if (zone.dataset["zoneTone"] !== tone) zone.dataset["zoneTone"] = tone;
              },
              onLeave: () => (zone.dataset["zoneTone"] = to),
              onLeaveBack: () => (zone.dataset["zoneTone"] = from),
            },
          },
        );
      });
    }, zone);
    return () => {
      ctx.revert();
      layers.forEach((l) => l.remove());
      back.hidden = true;
      zone.style.backgroundColor = "";
    };
  }, []);

  return (
    <div ref={ref} className="tone-zone relative isolate" data-zone-tone="graphite">
      {/* camadas de cor presas atrás do conteúdo (só com animação; ocupam altura zero) */}
      <div
        ref={backdrop}
        aria-hidden="true"
        hidden
        className="pointer-events-none sticky top-0 -z-10 -mb-[100lvh] h-lvh"
      />
      {children}
    </div>
  );
}
