import type { CategoryId } from "@/data/services";
import { useServices } from "./services-context";

const cards: { id: CategoryId; label: string; img: string }[] = [
  { id: "cortes", label: "Cortes", img: "/images/cat-cortes.webp" },
  { id: "barba", label: "Barba", img: "/images/cat-barba.webp" },
  { id: "sobrancelha", label: "Sobrancelha e design", img: "/images/cat-sobrancelha.webp" },
  { id: "tratamentos", label: "Tratamentos", img: "/images/cat-tratamentos.webp" },
];

export function Categories() {
  const { setCategory } = useServices();

  return (
    <section className="bg-section py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <span className="label-caps block text-center text-gold">Muito além da tesoura</span>
        <h2 className="mt-4 text-center font-display text-4xl sm:text-5xl">O que fazemos</h2>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cards.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className="group relative aspect-[3/4] overflow-hidden rounded-lg text-left"
            >
              <img
                src={c.img}
                alt={c.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <span className="absolute bottom-4 left-4 font-display text-xl text-foreground sm:text-2xl">
                {c.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
