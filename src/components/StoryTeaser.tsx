import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Scissors } from "lucide-react";
import { RevealLines } from "./RevealLines";
import { YearsSeal } from "./YearsSeal";

gsap.registerPlugin(ScrollTrigger);

/** Tom claro (papel): o início termina dissolvendo no creme e esta seção continua nele. */
const LIGHT_TONE = {
  "--background": "#efeff2",
  "--foreground": "#1b1c20",
  "--muted-foreground": "#5e606a",
} as CSSProperties;

/** O selo fica num medalhão grafite, então volta às cores do tema escuro. */
const DARK_TONE = { "--background": "#131417", "--muted-foreground": "#9a9ca6" } as CSSProperties;

/**
 * Primeira seção depois do início: apresenta Paulo e Sonely e leva para "Nossa história".
 * Foto dos fundadores revelada de baixo para cima (lazy: fica abaixo da dobra),
 * selo 25+, uma tesoura que corta a linha pontilhada no scroll e o botão para a página.
 * Só transform/opacity/clip-path/stroke (leve no celular).
 */
export function StoryTeaser() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const cut = el.querySelector<HTMLElement>("[data-cut]");
      const scissorsTravel = () => (cut?.offsetWidth ?? 0) - 22;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set("[data-cut-line]", { scaleX: 1 });
        gsap.set("[data-cut-scissors]", { x: scissorsTravel });
        return;
      }
      // a tesoura corta a linha pontilhada conforme a rolagem; atrás dela fica o traço dourado
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: cut,
            start: "top 85%",
            end: "top 45%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        .fromTo("[data-cut-line]", { scaleX: 0 }, { scaleX: 1 }, 0)
        .fromTo("[data-cut-scissors]", { x: 0 }, { x: scissorsTravel }, 0)
        .to("[data-cut-scissors]", { rotate: -14, repeat: 7, yoyo: true, duration: 0.0625 }, 0);
      gsap.fromTo(
        "[data-teaser-photo]",
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top bottom", once: true },
        },
      );
      gsap.fromTo(
        "[data-teaser-photo] img",
        { scale: 1.15 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
      gsap.from("[data-teaser-fade]", {
        opacity: 0,
        y: 18,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.15,
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="quem-somos"
      style={LIGHT_TONE}
      // A seção sobe por cima do fim do início (os últimos 12svh no celular e 24svh no
      // computador, exatamente o trecho em que a tela vira creme, ver HeroScene): o topo
      // dela é transparente e a foto já vai entrando enquanto o creme termina, em vez de
      // passar uma tela inteira vazia.
      className="relative z-[45] -mt-[12svh] overflow-hidden bg-[linear-gradient(to_bottom,transparent,var(--background)_12svh)] text-foreground md:-mt-[24svh] md:bg-[linear-gradient(to_bottom,transparent,var(--background)_24svh)]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-6 pt-6 md:items-start md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:pt-12 md:pb-24">
        <div className="relative mx-auto w-[58vw] max-w-[400px] md:w-[min(70vw,400px)]">
          <Link
            to="/historia"
            aria-label="Conheça a nossa história"
            data-teaser-photo
            className="group relative block w-full overflow-hidden rounded-[2px] shadow-[0_40px_90px_-40px_rgb(0_0_0/0.55)]"
          >
            <img
              src="/images/historia/fundadores-3.webp"
              srcSet="/images/historia/fundadores-3-400.webp 400w, /images/historia/fundadores-3-800.webp 800w, /images/historia/fundadores-3.webp 1132w"
              sizes="(min-width: 768px) 400px, min(58vw, 400px)"
              alt="Paulo e Sonely, fundadores da barbearia"
              width={1132}
              height={1600}
              loading="lazy"
              className="h-auto w-full transition-[filter] duration-500 group-hover:brightness-105"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-3 border border-brand-deep/40"
            />
          </Link>
          {/* selo 25+ sobre o canto da foto */}
          <div
            data-teaser-fade
            style={DARK_TONE}
            className="absolute -bottom-9 -right-7 rounded-full bg-background p-1.5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)] sm:-right-10"
          >
            <YearsSeal className="w-[5.5rem] text-[12px] sm:w-28 sm:text-[15px]" />
          </div>
        </div>

        <div className="relative">
          <span className="label-caps text-brand-deep">Quem cuida de você</span>
          <RevealLines
            lines={["Paulo e Sonely,", "26 anos cuidando de você."]}
            mutedFrom={1}
            className="mt-5 font-display text-[2.35rem] leading-[1.04] sm:text-5xl md:text-7xl"
          />
          <p
            data-teaser-fade
            className="mt-4 max-w-md md:mt-7 leading-relaxed text-muted-foreground"
          >
            Antes da barbearia, foi a cozinha, um comodozinho e um espaço onde mal cabia uma pessoa.
            Conheça como Paulo e Sonely construíram tudo isso, juntos.
          </p>
          <div data-cut aria-hidden className="relative mt-5 h-6 max-w-md md:mt-9">
            <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-brand-deep/35" />
            <span
              data-cut-line
              className="absolute inset-x-0 top-1/2 h-px origin-left scale-x-0 bg-brand-deep"
            />
            <Scissors
              data-cut-scissors
              strokeWidth={1.5}
              className="absolute left-0 top-1/2 h-[22px] w-[22px] -translate-y-1/2 text-brand-deep"
            />
          </div>
          <Link
            data-teaser-fade
            to="/historia"
            className="group mt-4 inline-flex md:mt-8 items-center gap-3 rounded-lg border border-brand-deep/60 px-6 py-3 font-medium text-brand-deep transition-colors hover:border-brand-deep hover:bg-brand/10"
          >
            Conheça nossa história
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
