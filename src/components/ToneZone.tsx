import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Faixa da página cujo fundo muda de cor conforme o bloco [data-tone] visível.
 * A troca é feita por variáveis CSS registradas (@property) com transição de 0,6s.
 */
export function ToneZone({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = ref.current;
    if (!zone) return;
    const ctx = gsap.context(() => {
      zone.querySelectorAll<HTMLElement>("[data-tone]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) zone.dataset["zoneTone"] = el.dataset["tone"] ?? "graphite";
          },
        });
      });
    }, zone);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="tone-zone" data-zone-tone="graphite">
      {children}
    </div>
  );
}
