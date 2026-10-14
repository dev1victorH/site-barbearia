import { professionals } from "@/data/services";
import { useServices } from "./services-context";

const photos: Record<string, string> = {
  sol: "/images/barbeiro-sol.webp",
  paulo: "/images/barbeiro-paulo.webp",
  matheus: "/images/barbeiro-matheus.webp",
};

export function Barbers() {
  const { openPro } = useServices();

  return (
    <section id="barbeiros" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <span className="label-caps block text-center text-gold">Quem cuida de você</span>
        <h2 className="mt-4 text-center font-display text-4xl sm:text-5xl">Nossos barbeiros</h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {professionals.map((p) => (
            <article key={p.id} className="group flex flex-col items-center text-center">
              <div className="blade-clip aspect-[4/5] w-full max-w-xs overflow-hidden">
                <img
                  src={photos[p.id]}
                  alt={`Detalhe do trabalho de ${p.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-6 font-display text-3xl uppercase tracking-wide">{p.name}</h3>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">{p.specialties}</p>
              <button
                onClick={() => openPro(p.id)}
                className="mt-5 border-b border-gold/60 pb-0.5 text-sm text-gold transition-colors hover:border-gold-soft hover:text-gold-soft"
              >
                Ver serviços
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
