import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CategoryId } from "@/data/services";
import { useServices } from "./services-context";
import { RevealLines } from "./RevealLines";

gsap.registerPlugin(ScrollTrigger);

const cards: { id: CategoryId; label: string; img: string }[] = [
  { id: "cortes", label: "Cortes", img: "/images/cat-cortes.webp" },
  { id: "barba", label: "Barba", img: "/images/cat-barba.webp" },
  { id: "sobrancelha", label: "Sobrancelha e design", img: "/images/cat-sobrancelha.webp" },
  { id: "tratamentos", label: "Tratamentos", img: "/images/cat-tratamentos.webp" },
];

export function Categories() {
  const { setCategory } = useServices();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-card]", {
        y: 48,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: "[data-cards]", start: "top 85%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <span className="label-caps block text-center text-brand-deep">O que fazemos</span>
        <RevealLines lines={["Muito além", "da tesoura"]} className="mt-4 text-center font-display text-5xl leading-[1] sm:text-7xl" />

        <div
          data-cards
          className="-mx-6 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0"
        >
          {cards.map((c) => (
            <button
              key={c.id}
              data-card
              onClick={() => setCategory(c.id)}
              className="group relative aspect-[3/4] w-[70vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-lg text-left md:w-auto md:max-w-none"
            >
              <img
                src={c.img}
                alt={c.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute bottom-4 left-4 right-4 font-display text-2xl text-paper transition-transform duration-500 group-hover:-translate-y-2">
                {c.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
