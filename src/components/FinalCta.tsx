import { Calendar, MessageCircle } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { BOOKING_URL, WHATSAPP_URL } from "@/data/services";

export function FinalCta() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden">
      <img
        src="/images/final-cta.webp"
        alt="Cadeira de barbeiro em luz quente"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 px-6 text-center">
        <h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-6xl">
          Seu próximo corte começa aqui.
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <AnimatedButton href={BOOKING_URL} size="lg" pulse>
            <Calendar className="h-5 w-5" /> Agendar horário
          </AnimatedButton>
          <AnimatedButton href={WHATSAPP_URL} size="lg" variant="outline">
            <MessageCircle className="h-5 w-5" /> WhatsApp
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
