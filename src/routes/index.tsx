import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, CheckCircle2, MessageCircle, Scissors } from "lucide-react";
import { ScissorsBackground } from "@/components/ScissorsBackground";
import { MascotScissor } from "@/components/MascotScissor";
import { GoldButton } from "@/components/GoldButton";
import {
  BOOKING_URL,
  PHONE_DISPLAY,
  WHATSAPP_URL,
  professionals,
} from "@/data/services";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paulo e Soneli — Barbearia | Serviços e agendamento" },
      {
        name: "description",
        content:
          "Barbearia Paulo e Soneli: cortes, barba, sobrancelhas e mais com Sol, Paulo e Matheus. Veja os preços e agende seu horário.",
      },
      { property: "og:title", content: "Paulo e Soneli — Barbearia" },
      {
        property: "og:description",
        content: "Tradição, estilo e cuidado em cada corte. Veja os serviços e agende online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  { icon: Scissors, title: "Escolha o serviço", text: "Veja a lista do seu profissional favorito." },
  { icon: Calendar, title: "Clique em agendar", text: "Você será levado à nossa agenda online." },
  { icon: CheckCircle2, title: "Confirme seu horário", text: "Pronto! É só chegar no horário marcado." },
];

function Index() {
  const [activeId, setActiveId] = useState(professionals[0]!.id);
  const active = professionals.find((p) => p.id === activeId)!;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScissorsBackground />
      <MascotScissor />

      <main className="relative z-10">
        {/* Hero */}
        <section className="mx-auto flex min-h-[90vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
          <span className="mb-6 text-xs uppercase tracking-[0.35em] text-muted-foreground">
            Barbearia
          </span>
          <h1 className="font-display text-5xl font-semibold leading-tight sm:text-7xl">
            Paulo <span className="italic text-gold">e</span> Soneli
          </h1>
          <div className="my-6 h-px w-24 bg-gold/60" />
          <p className="max-w-md text-lg text-muted-foreground">
            Tradição, estilo e cuidado em cada corte.
          </p>
          <div className="mt-10">
            <GoldButton href={BOOKING_URL} size="lg" pulse>
              <Calendar className="h-5 w-5" /> Agendar horário
            </GoldButton>
          </div>
        </section>

        {/* Profissionais e serviços */}
        <section id="servicos" className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-center font-display text-3xl sm:text-4xl">Profissionais & serviços</h2>
          <p className="mt-3 text-center text-muted-foreground">
            Escolha um profissional para ver os serviços.
          </p>

          <div role="tablist" className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
            {professionals.map((p) => {
              const selected = p.id === activeId;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(p.id)}
                  className={cn(
                    "btn-shine rounded-lg border px-3 py-5 text-center sm:py-7",
                    selected
                      ? "border-gold bg-gold/10 shadow-lg"
                      : "border-border bg-card/60 hover:border-gold/60",
                  )}
                >
                  <span
                    className={cn(
                      "block font-display text-2xl sm:text-3xl",
                      selected ? "text-gold" : "text-foreground",
                    )}
                  >
                    {p.name}
                  </span>
                  <span className="mt-1 hidden text-xs text-muted-foreground sm:block">{p.role}</span>
                </button>
              );
            })}
          </div>

          <div key={active.id} role="tabpanel" className="mt-8 rounded-lg border border-border bg-card/70 p-5 backdrop-blur-sm sm:p-8">
            {active.notice && (
              <p className="mb-5 rounded-md border border-gold/40 bg-gold/10 px-4 py-2.5 text-sm text-gold-soft">
                {active.notice}
              </p>
            )}
            <ul className="divide-y divide-border">
              {active.services.map((s, i) => (
                <li
                  key={s.name}
                  className="animate-fade-slide-up flex items-baseline justify-between gap-4 py-3.5"
                  style={{ animationDelay: `${i * 35}ms` }}
                >
                  <span className="text-foreground">{s.name}</span>
                  <span className="shrink-0 whitespace-nowrap font-medium text-gold">{s.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 text-center">
              <GoldButton href={BOOKING_URL}>
                Agendar com {active.name}
              </GoldButton>
            </div>
          </div>
        </section>

        {/* Como agendar */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-center font-display text-3xl sm:text-4xl">Como agendar</h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-lg border border-border bg-card/60 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-gold">
                  <step.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">Passo {i + 1}</p>
                <h3 className="mt-1 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <GoldButton href={BOOKING_URL} pulse>
              <Calendar className="h-4 w-4" /> Agendar agora
            </GoldButton>
          </div>
        </section>

        {/* Contato */}
        <section className="mx-auto max-w-xl px-6 py-20 text-center">
          <h2 className="font-display text-3xl sm:text-4xl">Contato</h2>
          <p className="mt-4 text-2xl font-medium text-gold">{PHONE_DISPLAY}</p>
          <div className="mt-8">
            <GoldButton href={WHATSAPP_URL} variant="outline">
              <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
            </GoldButton>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-border py-8 text-center text-sm text-muted-foreground">
        <span className="font-display text-base text-foreground">Paulo e Soneli</span> · Barbearia
      </footer>

      {/* WhatsApp flutuante */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="btn-shine fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
