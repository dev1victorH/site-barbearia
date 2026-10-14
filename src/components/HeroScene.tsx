import { Calendar } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { Wordmark } from "./Wordmark";
import { BOOKING_URL } from "@/data/services";

export function HeroScene() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      <img
        src="/images/hero.webp"
        alt="Interior da barbearia Paulo e Soneli, com cadeira, espelho e luz quente"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

      <header className="relative z-10 flex items-center justify-center px-6 py-6">
        <Wordmark className="text-lg text-foreground sm:text-xl" />
      </header>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        <span className="label-caps text-gold">Barbearia Paulo e Soneli</span>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.05] sm:text-7xl">
          Tradição, estilo e cuidado em cada corte
        </h1>
        <div className="my-7 h-px w-20 bg-gold/60" />
        <div className="flex flex-wrap items-center justify-center gap-4">
          <AnimatedButton href={BOOKING_URL} size="lg" pulse>
            <Calendar className="h-5 w-5" /> Agendar horário
          </AnimatedButton>
          <AnimatedButton href="#servicos" size="lg" variant="outline">
            Ver serviços
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
