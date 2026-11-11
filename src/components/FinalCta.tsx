import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { RevealLines } from "./RevealLines";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BOOKING_URL, WHATSAPP_URL } from "@/data/services";

gsap.registerPlugin(ScrollTrigger);

export function FinalCta() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-cta-img]", { scale: 1.1 }, {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[90svh] items-center justify-center overflow-hidden">
      <img
        data-cta-img
        src="/images/final-barbearia.webp"
        alt="Cadeira de barbeiro vazia na barbearia Paulo e Soneli"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 px-6 text-center">
        <RevealLines
          lines={["Seu próximo corte", "começa aqui."]}
          className="mx-auto max-w-3xl font-display text-5xl leading-[1.02] text-paper sm:text-7xl"
        />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <AnimatedButton href={BOOKING_URL} size="lg" pulse>
            <Calendar className="h-5 w-5" /> Agendar horário
          </AnimatedButton>
          <AnimatedButton href={WHATSAPP_URL} size="lg" variant="outline">
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
