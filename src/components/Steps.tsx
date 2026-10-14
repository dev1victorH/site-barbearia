import { AnimatedButton } from "./AnimatedButton";
import { BOOKING_URL } from "@/data/services";

const steps = [
  { title: "Escolha o serviço", text: "Veja a lista do seu profissional favorito." },
  { title: "Clique em agendar", text: "Você será levado à nossa agenda online." },
  { title: "Confirme seu horário", text: "Pronto! É só chegar no horário marcado." },
];

export function Steps() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <span className="label-caps block text-center text-gold">Simples assim</span>
        <h2 className="mt-4 text-center font-display text-4xl sm:text-5xl">Como agendar</h2>
        <ol className="mt-14 grid gap-6 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-border bg-card/60 p-6 text-center">
              <span className="font-display text-4xl text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <AnimatedButton href={BOOKING_URL}>Agendar agora</AnimatedButton>
        </div>
      </div>
    </section>
  );
}
