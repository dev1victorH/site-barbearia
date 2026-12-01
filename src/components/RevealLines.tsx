import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

interface RevealLinesProps {
  /** Cada item é uma linha do título. */
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** A partir deste índice as linhas ficam em cinza quente e acendem depois. */
  mutedFrom?: number;
  /** Revela na montagem (hero/entrada) em vez de esperar a rolagem. */
  onMount?: boolean;
  start?: string;
  delay?: number;
  /**
   * Não esconde o texto com opacidade (só máscara + desfoque). Use no título principal:
   * o navegador conta o maior conteúdo da tela (LCP) assim que ele é pintado, e texto com
   * opacidade 0 não conta, o que atrasava a nota de desempenho.
   */
  keepVisible?: boolean;
}

/**
 * Padrão de título do site: cada linha sobe de dentro de uma máscara com
 * desfoque de movimento (blur 8px → 0) e uma sombra fantasma de 25% que some junto.
 */
export function RevealLines({
  lines,
  as = "h2",
  className,
  mutedFrom,
  onMount = false,
  start = "top 85%",
  delay = 0,
  keepVisible = false,
}: RevealLinesProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const items = gsap.utils.toArray<HTMLElement>("[data-line]");
      const ghosts = gsap.utils.toArray<HTMLElement>("[data-ghost]");

      if (reduce) {
        gsap.set(items, { yPercent: 0, opacity: 1, filter: "blur(0px)" });
        gsap.set(ghosts, { opacity: 0 });
        return;
      }

      // Camada própria (will-change) só durante a animação: assim o desfoque é aplicado
      // pela placa de vídeo em vez de repintar o texto a cada quadro, e depois a
      // camada é liberada (dezenas de títulos com camada fixa pesavam na memória).
      gsap.set(items, {
        yPercent: 112,
        opacity: keepVisible ? 1 : 0,
        filter: "blur(8px)",
        willChange: "transform, opacity, filter",
      });
      gsap.set(ghosts, {
        yPercent: 112,
        y: 12,
        opacity: 0.25,
        filter: "blur(8px)",
        willChange: "transform, opacity, filter",
      });

      const config = {
        yPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        delay,
        clearProps: "filter,willChange",
      };
      const ghostConfig = {
        yPercent: 0,
        y: 12,
        opacity: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        delay,
        clearProps: "filter,willChange",
      };

      if (onMount) {
        gsap.to(items, config);
        gsap.to(ghosts, ghostConfig);
      } else {
        gsap.to(items, { ...config, scrollTrigger: { trigger: el, start, once: true } });
        gsap.to(ghosts, {
          ...ghostConfig,
          scrollTrigger: { trigger: el, start, once: true },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [lines.join("|"), onMount, start, delay, keepVisible]);

  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      {lines.map((text, i) => (
        <span
          key={`${text}-${i}`}
          className="relative -my-[0.12em] block overflow-hidden py-[0.12em]"
        >
          <span
            data-line
            className={cn(
              "block",
              mutedFrom !== undefined && i >= mutedFrom && "text-muted-foreground",
            )}
          >
            {text}
          </span>
          <span data-ghost aria-hidden="true" className="absolute inset-0 block py-[0.12em]">
            {text}
          </span>
        </span>
      ))}
    </Tag>
  );
}
