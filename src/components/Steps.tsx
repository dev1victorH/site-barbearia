import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedButton } from "./AnimatedButton";
import { BOOKING_URL } from "@/data/services";
import { RevealLines } from "./RevealLines";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { title: "Escolha o serviço", text: "Veja a lista do seu profissional favorito." },
  { title: "Clique em agendar", text: "Você será levado à nossa agenda online." },
  { title: "Confirme seu horário", text: "Pronto! É só chegar no horário marcado." },
];

export function Steps() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-line-fill]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: true } },
      );
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.25 },
          { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "top 50%", scrub: true } },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <span className="label-caps block text-center text-brand">Simples assim</span>
        <RevealLines
          lines={["Como agendar"]}
          className="mt-4 text-center font-display text-4xl sm:text-6xl"
        />
        <ol data-steps className="relative mt-16 space-y-16 pl-16 sm:pl-24">
          <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-px bg-border sm:left-8" />
          <span data-line-fill aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-px origin-top bg-sky sm:left-8" />
          {steps.map((step, i) => (
            <li key={step.title} data-step className="relative">
              <span className="absolute -left-16 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-sky bg-background font-display text-lg text-sky sm:-left-24 sm:h-16 sm:w-16 sm:text-2xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-3xl text-foreground sm:text-5xl">{step.title}</h3>
              <p className="mt-2 text-base text-foreground/80">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 text-center">
          <AnimatedButton href={BOOKING_URL}>Agendar agora</AnimatedButton>
        </div>
      </div>
    </section>
  );
}
