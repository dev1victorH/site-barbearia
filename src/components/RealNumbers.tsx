import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealLines } from "./RevealLines";

gsap.registerPlugin(ScrollTrigger);

/**
 * Só fatos confirmados pela barbearia. Não acrescentar número sem confirmação.
 * `value` é o que gira no contador (só os algarismos giram; um ponto ficaria parado);
 * `prefix`/`suffix` saem menores, em dourado; `spoken` é o que o leitor de tela lê.
 */
type RealNumber = {
  value: string;
  prefix?: string;
  suffix?: string;
  spoken: string;
  label: string;
  text: string;
};

const numbers: RealNumber[] = [
  {
    value: "26",
    spoken: "26",
    label: "anos de profissão",
    text: "Duas décadas e meia de técnica apurada, corte a corte. Experiência que aparece no acabamento.",
  },
  {
    value: "700",
    prefix: "+",
    spoken: "Mais de 700",
    label: "clientes por mês",
    text: "Mais de setecentas pessoas na cadeira todo mês, muitas voltando porque sabem o que vão encontrar.",
  },
  {
    value: "100",
    prefix: "+",
    suffix: "mil",
    spoken: "Mais de 100 mil",
    label: "atendimentos",
    text: "Mais de cem mil cortes e barbas ao longo de 26 anos. Cada um com seu estilo, todos com o mesmo cuidado.",
  },
];

/** A frase que acende palavra por palavra; as três palavras-chave ficam douradas e sublinhadas. */
const statement: { word: string; key?: boolean }[] = [
  { word: "É" },
  { word: "sobre" },
  { word: "identidade,", key: true },
  { word: "confiança", key: true },
  { word: "e" },
  { word: "cuidado.", key: true },
];

/** Cada coluna tem 0–9 duas vezes: o algarismo dá uma volta inteira antes de parar. */
const CELLS = 20;
const restY = (digit: number) => -((10 + digit) * 100) / CELLS;

function Odometer({ value }: { value: string }) {
  return (
    <span className="flex">
      {value.split("").map((d, i) =>
        !/\d/.test(d) ? (
          <span key={i} className="block h-[1em] leading-[1]">
            {d}
          </span>
        ) : (
          <span key={i} className="block h-[1em] overflow-hidden">
            <span
              data-odo-col
              data-digit={d}
              className="flex flex-col will-change-transform"
              style={{ transform: `translateY(${restY(Number(d))}%)` }}
            >
              {Array.from({ length: CELLS }, (_, k) => (
                <span key={k} className="block h-[1em] leading-[1]">
                  {k % 10}
                </span>
              ))}
            </span>
          </span>
        ),
      )}
    </span>
  );
}

/**
 * Cena 6 · "os números não mentem": a frase acende palavra por palavra no scroll
 * (identidade, confiança e cuidado em dourado, com sublinhado que se desenha) e os
 * números reais giram como um contador mecânico até parar no valor certo.
 * O HTML já sai no estado final (sem JS ou com movimento reduzido fica pronto).
 * Só transform e opacity no celular; o brilho dourado contínuo só no computador.
 */
export function RealNumbers() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // 1. a frase acende conforme a rolagem
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      const lit = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "[data-statement]",
          start: "top 82%",
          end: "bottom 50%",
          scrub: 0.6,
        },
      });
      words.forEach((w, i) => {
        lit.fromTo(w, { opacity: 0.14 }, { opacity: 1, duration: 1 }, i * 0.7);
        const line = w.querySelector("[data-underline]");
        if (line) lit.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1 }, i * 0.7 + 0.4);
      });

      // 2. "Os números não mentem." com o traço dourado correndo
      gsap
        .timeline({ scrollTrigger: { trigger: "[data-kicker]", start: "top 85%", once: true } })
        .fromTo(
          "[data-kicker-line]",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "power3.inOut" },
        )
        .from("[data-kicker-text]", { opacity: 0, x: -16, duration: 0.6, ease: "power3.out" }, 0.4);

      // 3. os números giram e param, um depois do outro
      const cards = gsap.utils.toArray<HTMLElement>("[data-number]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: "[data-numbers]", start: "top 75%", once: true },
      });
      cards.forEach((card, i) => {
        const at = i * 0.22;
        tl.from(card, { opacity: 0, y: 40, duration: 0.8, ease: "power3.out" }, at);
        card.querySelectorAll<HTMLElement>("[data-odo-col]").forEach((col, c, all) => {
          const end = restY(Number(col.dataset["digit"]));
          tl.fromTo(
            col,
            { yPercent: 0, y: 0 },
            { yPercent: end, y: 0, duration: 1.6 + (all.length - 1 - c) * 0.35, ease: "expo.out" },
            at + 0.1,
          );
        });
        tl.fromTo(
          card.querySelector("[data-number-rule]"),
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: "power3.inOut" },
          at + 0.3,
        );
        tl.from(
          card.querySelectorAll("[data-number-fade]"),
          { opacity: 0, y: 14, duration: 0.6, ease: "power3.out", stagger: 0.08 },
          at + 0.7,
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="relative overflow-hidden px-6 pb-4 pt-[15svh] sm:pb-14 sm:pt-[28svh]"
    >
      {/* degradê do papel claro das faixas para o grafite, sem corte seco */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[14svh] bg-gradient-to-b from-paper via-paper/45 to-transparent sm:h-[32svh]"
      />
      <div className="mx-auto max-w-6xl">
        <RevealLines
          lines={["Isso não é só um corte."]}
          className="font-display text-2xl leading-[1.05] text-muted-foreground sm:text-3xl"
        />

        <p
          data-statement
          data-pause-offscreen
          className="mt-6 max-w-5xl font-display text-[2.1rem] leading-[1.08] text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          {statement.map(({ word, key }, i) => (
            <span key={i}>
              <span data-word className={`relative inline-block ${key ? "text-brand" : ""}`}>
                <span className={key ? "md:gold-shimmer" : undefined}>{word}</span>
                {key && (
                  <span
                    data-underline
                    aria-hidden
                    className="absolute inset-x-0 -bottom-[0.06em] block h-[2px] origin-left bg-brand/70"
                  />
                )}
              </span>{" "}
            </span>
          ))}
        </p>

        <div data-kicker className="mt-9 flex items-center gap-5 sm:mt-24">
          <span
            data-kicker-line
            aria-hidden
            className="block h-px w-8 origin-left bg-brand sm:w-24"
          />
          <span data-kicker-text className="label-caps text-brand-soft">
            Os números não mentem
          </span>
        </div>

        <ul
          data-numbers
          // celular: os três lado a lado (colunas proporcionais ao tamanho de cada número), só com
          // o rótulo; o texto de apoio entra do tablet para cima
          className="mt-6 grid grid-cols-[0.75fr_1.05fr_1.3fr] gap-3.5 sm:mt-14 sm:grid-cols-3 sm:gap-10"
        >
          {numbers.map((n, i) => (
            <li key={n.label} data-number className="group relative">
              <span
                data-number-fade
                aria-hidden
                className="label-caps hidden text-muted-foreground/70 sm:block"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* tamanho pensado para "+100 mil" caber na coluna; os três números usam o mesmo */}
              <span
                aria-hidden
                className="flex items-start whitespace-nowrap font-display text-[min(12.5vw,3.4rem)] leading-[1] text-brand [font-variant-numeric:lining-nums_tabular-nums] transition-transform duration-500 ease-out sm:mt-3 sm:text-[8.5vw] md:group-hover:-translate-y-1 lg:text-[7.5rem]"
              >
                {n.prefix && (
                  <span
                    data-number-fade
                    className="mr-[0.04em] mt-[0.12em] text-[0.42em] leading-[1]"
                  >
                    {n.prefix}
                  </span>
                )}
                <Odometer value={n.value} />
                {n.suffix && (
                  <span
                    data-number-fade
                    className="ml-[0.12em] self-end text-[0.36em] leading-[1.4]"
                  >
                    {n.suffix}
                  </span>
                )}
              </span>
              <span
                data-number-rule
                aria-hidden
                className="mt-2 block h-px w-full origin-left bg-gradient-to-r from-brand via-brand/50 to-transparent sm:mt-5"
              />
              <p
                data-number-fade
                className="mt-2 text-xs leading-[1.3] text-foreground sm:label-caps sm:leading-normal sm:mt-5"
              >
                <span className="sr-only">{n.spoken} </span>
                {n.label}
              </p>
              <p
                data-number-fade
                className="mt-3 hidden max-w-xs leading-relaxed text-muted-foreground sm:block"
              >
                {n.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
