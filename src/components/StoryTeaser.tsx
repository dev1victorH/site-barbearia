import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { RevealLines } from "./RevealLines";
import { LineDrawing } from "./historia/LineDrawing";

gsap.registerPlugin(ScrollTrigger);

/**
 * Chamada para a página "Nossa história": foto dos fundadores revelada de baixo
 * para cima, a tesoura dourada se desenhando no scroll e o botão para a página.
 * Só transform/opacity/clip-path/stroke (leve no celular).
 */
export function StoryTeaser() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const strokes = gsap.utils.toArray<SVGGeometryElement>("[data-stroke]");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 0 });
        return;
      }
      gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(strokes, {
        strokeDashoffset: 0,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 75%", end: "center 45%", scrub: 0.6 },
      });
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
            src="/images/historia/fundadores-2.webp"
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
          <LineDrawing
            name="tesoura"
            className="pointer-events-none absolute -top-20 right-0 hidden h-40 w-40 text-brand/70 md:block"
          />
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
          <Link
            data-teaser-fade
            to="/historia"
            className="group mt-10 inline-flex items-center gap-3 rounded-lg border border-brand/60 px-6 py-3 font-medium text-brand-soft transition-colors hover:border-brand-soft hover:bg-brand/10"
          >
            Conheça nossa história
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
