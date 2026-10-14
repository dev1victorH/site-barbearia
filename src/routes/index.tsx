import { createFileRoute } from "@tanstack/react-router";
import { Calendar, CheckCircle2, ListChecks, MessageCircle } from "lucide-react";
import { BackgroundCutAnimation } from "@/components/BackgroundCutAnimation";
import { ScissorsMascot } from "@/components/ScissorsMascot";
import { AnimatedButton } from "@/components/AnimatedButton";
import { ServicesTabs } from "@/components/ServicesTabs";
import { Gallery } from "@/components/Gallery";
import { BOOKING_URL, PHONE_DISPLAY, WHATSAPP_URL } from "@/data/services";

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
  { icon: ListChecks, title: "Escolha o serviço", text: "Veja a lista do seu profissional favorito." },
  { icon: Calendar, title: "Clique em agendar", text: "Você será levado à nossa agenda online." },
  { icon: CheckCircle2, title: "Confirme o horário", text: "Pronto! É só chegar no horário marcado." },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScissorsMascot />

      <main>
        {/* Primeira metade: Hero + Serviços, com a animação de fundo */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
          >
            <BackgroundCutAnimation />
          </div>

          <section className="relative z-10 mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-center px-6 text-center sm:items-start sm:text-left">
            <span className="mb-6 text-xs uppercase tracking-[0.35em] text-muted-foreground">Barbearia</span>
            <h1 className="font-display text-5xl font-semibold leading-tight sm:text-7xl">
              Paulo <span className="italic text-gold">e</span> Soneli
            </h1>
            <div className="my-6 h-px w-24 bg-gold/60" />
            <p className="max-w-md text-lg text-muted-foreground">Tradição, estilo e cuidado em cada corte</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <AnimatedButton href={BOOKING_URL} size="lg" pulse>
                <Calendar className="h-5 w-5" /> Agendar horário
              </AnimatedButton>
              <AnimatedButton href="#servicos" size="lg" variant="outline">
                Ver serviços
              </AnimatedButton>
            </div>
          </section>

          <section id="servicos" className="relative z-10 mx-auto max-w-4xl px-6 py-24">
            <h2 className="text-center font-display text-3xl sm:text-4xl">Profissionais & serviços</h2>
            <p className="mt-3 text-center text-muted-foreground">Escolha um profissional para ver os serviços.</p>
            <ServicesTabs />
          </section>
        </div>

        <Gallery />

        <section className="mx-auto max-w-4xl px-6 py-24">
          <h2 className="text-center font-display text-3xl sm:text-4xl">Como agendar</h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-border bg-card/60 p-6 text-center">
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
            <AnimatedButton href={BOOKING_URL}>
              <Calendar className="h-4 w-4" /> Agendar agora
            </AnimatedButton>
          </div>
        </section>

        <section className="bg-section py-24">
          <div className="mx-auto max-w-xl px-6 text-center">
            <h2 className="font-display text-3xl sm:text-4xl">Contato</h2>
            <p className="mt-4 text-2xl font-medium text-gold">{PHONE_DISPLAY}</p>
            <div className="mt-8">
              <AnimatedButton href={WHATSAPP_URL} size="lg">
                <MessageCircle className="h-5 w-5" /> Falar no WhatsApp
              </AnimatedButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <span className="font-display text-base text-foreground">Paulo e Soneli</span> · Barbearia
      </footer>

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
