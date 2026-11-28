import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { professionals } from "@/data/services";
import { useServices } from "./services-context";

gsap.registerPlugin(ScrollTrigger);

/** Faixa de fundo exibida atrás do nome ativo: ferramentas da especialidade de cada um na bancada da barbearia. */
const workPhoto: Record<string, string> = {
  sol: "/images/barbeiro-fundo-sol.webp",
  paulo: "/images/barbeiro-fundo-paulo.webp",
  matheus: "/images/barbeiro-fundo-matheus.webp",
  malcon: "/images/barbeiro-fundo-malcon.webp",
};

function Arrow() {
  return (
    <svg viewBox="0 0 48 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-[0.28em] w-[0.56em]" aria-hidden="true">
      <path d="M2 12h42M34 3l10 9-10 9" />
    </svg>
  );
}

export function Barbers() {
  const { openPro } = useServices();
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  /** Barbeiro sob o cursor (ou foco/toque): a foto dele aparece levemente ampliada. */
  const [hovered, setHovered] = useState<number | null>(null);
  const [reduce, setReduce] = useState(false);
  const lastPointer = useRef<{ x: number; y: number } | null>(null);
  const n = professionals.length;

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(r);
    if (r || !root.current || !list.current) return;
    const ul = list.current;
    const ctx = gsap.context(() => {
      const state = { p: 0 };
      const apply = () => {
        const h = (ul.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;
        ul.style.transform = `translate3d(0, ${-(state.p * (n - 1) + 0.5) * h}px, 0)`;
        setActive(Math.round(state.p * (n - 1)));
      };
      apply();
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: apply,
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, onRefresh: apply },
      });
    }, root);
    return () => ctx.revert();
  }, [n]);

  // Ao rolar, a lista anda por baixo do cursor parado: o destaque volta para quem
  // está no centro, senão a foto e o texto ficavam presos no barbeiro errado.
  useEffect(() => setHovered(null), [active]);

  // Baixa os 4 retratos de uma vez para a troca não esperar a rede.
  // Só quando a seção se aproxima, para não disputar a conexão com a primeira tela.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        professionals.forEach((p) => {
          const img = new Image();
          img.src = `/images/barbeiro-${p.id}.webp`;
        });
      },
      { rootMargin: "1500px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const current = professionals[hovered ?? active]!;

  if (reduce) {
    return (
      <section id="barbeiros" className="px-6 py-24">
        <span className="label-caps block text-brand">Quem cuida de você</span>
        <ul className="mt-8 space-y-10">
          {professionals.map((p) => (
            <li key={p.id}>
              <button onClick={() => openPro(p.id)} className="flex w-full items-center justify-between gap-4 text-left font-display text-[17vw] uppercase leading-none md:text-[12vw]">
                {p.name} <Arrow />
              </button>
              <p className="mt-2 text-sm text-muted-foreground">{p.specialties}</p>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section id="barbeiros" ref={root} className="relative" style={{ height: `${100 + n * 70}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Fotos de trabalho atrás da linha ativa: reveal horizontal por clip-path */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[clamp(150px,19vw,300px)] -translate-y-1/2">
          {professionals.map((p, i) => (
            <div
              key={p.id}
              className="absolute inset-0 overflow-hidden transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)]"
              style={{ clipPath: i === active ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
            >
              {/* escurecida no próprio arquivo: um filter aqui era repintado a cada quadro da revelação */}
              <img src={workPhoto[p.id]} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        {/* Coluna de especialidades */}
        <div className="absolute inset-x-6 top-20 z-10 md:inset-x-auto md:left-8 md:top-1/2 md:w-[24%] md:-translate-y-1/2">
          <span className="label-caps block text-brand">Quem cuida de você</span>
          <div className="mt-4 flex items-center gap-4 md:block">
            <AnimatePresence mode="wait">
              <m.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-4 md:block"
              >
                <img
                  src={`/images/barbeiro-${current.id}.webp`}
                  loading="lazy"
                  alt={`${current.name}, da equipe da Barbearia Paulo e Sonely`}
                  className="blade-clip duotone h-20 w-16 shrink-0 origin-left object-cover object-top transition-transform duration-300 ease-out md:h-40 md:w-32 md:origin-top-left"
                  style={{ transform: hovered !== null ? "scale(1.1)" : undefined }}
                />
                <p className="max-w-xs text-sm text-muted-foreground md:mt-5 md:text-base">{current.specialties}</p>
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Lista gigante */}
        <ul ref={list} className="absolute inset-x-0 top-1/2 z-10 will-change-transform md:left-[30%]">
          {professionals.map((p, i) => (
            <li key={p.id}>
              <button
                onClick={() => openPro(p.id)}
                onPointerMove={(e) => {
                  // Ao rolar, o Chrome dispara eventos de ponteiro com o cursor parado
                  // (a lista é que andou). Só conta como hover se o mouse se mexeu de verdade.
                  const last = lastPointer.current;
                  if (last && last.x === e.clientX && last.y === e.clientY) return;
                  lastPointer.current = { x: e.clientX, y: e.clientY };
                  if (hovered !== i) setHovered(i);
                }}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                aria-label={`Ver serviços de ${p.name}`}
                className="group flex w-full items-center justify-between gap-4 px-6 py-[0.08em] text-left font-display text-[17vw] uppercase leading-none text-foreground transition-opacity duration-500 md:pr-10 md:text-[12vw]"
                style={{ opacity: i === active ? 1 : 0.2 }}
              >
                <span>{p.name}</span>
                <span className="text-brand transition-transform duration-300 group-hover:translate-x-3">
                  <Arrow />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
