import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Scissors } from "lucide-react";
import { RevealLines } from "./RevealLines";

gsap.registerPlugin(ScrollTrigger);

/**
 * Chamada para a página "Nossa história": foto dos fundadores revelada de baixo
 * para cima, uma tesoura que corta a linha pontilhada no scroll e o botão para a página.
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
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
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
        delay: 0.3,
        scrollTrigger: { trigger: el, start: "top 65%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden border-t border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:py-32">
        <Link
          to="/historia"
          aria-label="Conheça a nossa história"
          data-teaser-photo
          className="group relative mx-auto block w-[min(70vw,400px)] overflow-hidden rounded-[2px] shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9)]"
        >
          <img
            src="/images/historia/fundadores-3.webp"
            alt="Paulo e Sonely, fundadores da barbearia"
            width={1132}
            height={1600}
            loading="lazy"
            className="h-auto w-full transition-[filter] duration-500 group-hover:brightness-105"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-3 border border-brand/40"
          />
        </Link>

        <div className="relative">
          <span className="label-caps text-brand">Nossa história · 26 anos</span>
          <RevealLines
            lines={["Da cozinha de casa", "à Galeria Central."]}
            mutedFrom={1}
            className="mt-5 font-display text-[2.35rem] leading-[1.04] sm:text-5xl md:text-7xl"
          />
          <p data-teaser-fade className="mt-7 max-w-md leading-relaxed text-muted-foreground">
            Antes da barbearia, foi a cozinha, um comodozinho e um espaço onde mal cabia uma pessoa.
            Conheça como Paulo e Sonely construíram tudo isso, juntos.
          </p>
          <div data-cut aria-hidden className="relative mt-9 h-6 max-w-md">
            <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-brand/35" />
            <span
              data-cut-line
              className="absolute inset-x-0 top-1/2 h-px origin-left scale-x-0 bg-brand"
            />
            <Scissors
              data-cut-scissors
              strokeWidth={1.5}
              className="absolute left-0 top-1/2 h-[22px] w-[22px] -translate-y-1/2 text-brand-soft"
            />
          </div>
          <Link
            data-teaser-fade
            to="/historia"
            className="group mt-8 inline-flex items-center gap-3 rounded-lg border border-brand/60 px-6 py-3 font-medium text-brand-soft transition-colors hover:border-brand-soft hover:bg-brand/10"
          >
            Conheça nossa história
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
