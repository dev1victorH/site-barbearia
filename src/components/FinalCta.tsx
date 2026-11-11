import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { RevealLines } from "./RevealLines";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BOOKING_URL, WHATSAPP_URL } from "@/data/services";

gsap.registerPlugin(ScrollTrigger);

/** Convite final para agendar: só tipografia sobre o grafite, com um traço dourado que se desenha. */
export function FinalCta() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-cta-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.inOut",
          delay: 0.35,
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        },
      );
      gsap.from("[data-cta-fade]", {
        opacity: 0,
        y: 16,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.6,
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-hide-mobile-bar className="border-t border-border px-6 py-28 text-center sm:py-40">
      <span className="label-caps text-brand">Agenda online</span>
      <RevealLines
        lines={["Reserve seu horário."]}
        className="mx-auto mt-5 max-w-3xl font-display text-5xl leading-[1.02] sm:text-7xl"
      />
      <span
        data-cta-line
        aria-hidden="true"
        className="mx-auto mt-8 block h-px w-24 origin-center bg-brand sm:w-32"
      />
      <p data-cta-fade className="mx-auto mt-8 max-w-md text-base text-muted-foreground">
        Escolha o profissional e o horário direto na nossa agenda, ou fale com a gente pelo
        WhatsApp.
      </p>
      <div data-cta-fade className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <AnimatedButton href={BOOKING_URL} size="lg" pulse>
          <Calendar className="h-5 w-5" /> Agendar horário
        </AnimatedButton>
        <AnimatedButton href={WHATSAPP_URL} size="lg" variant="outline">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </AnimatedButton>
      </div>
    </section>
  );
}
