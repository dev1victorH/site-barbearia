import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Instagram } from "lucide-react";
import { FOUNDERS, INSTAGRAM_HANDLE, INSTAGRAM_URL, STORY_INTRO, chapters } from "@/data/historia";
import { BOOKING_URL } from "@/data/services";
import { openExternal } from "@/lib/open-external";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { LineDrawing } from "./LineDrawing";
import { DevSignature } from "../DevSignature";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Página "Nossa história".
 * 1. Cortina: duas folhas escuras com filete dourado se abrem e revelam os fundadores.
 * 2. Capítulos: um fio dourado desce pela página e, em cada capítulo, um desenho em
 *    traço se desenha conforme a rolagem.
 * 3. Fundadores, agradecimento e Instagram.
 * Tudo com transform/opacity/stroke: nada de blur animado (pesado no Safari do celular).
 */
export function Story() {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const strokes = gsap.utils.toArray<SVGGeometryElement>("[data-stroke]");
      if (reduce) {
        gsap.set("[data-curtain]", { display: "none" });
        gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 0 });
        return;
      }

      // 1 · cortina
      lockScroll();
      gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
      const intro = gsap.timeline({ delay: 0.25, onComplete: unlockScroll });
      intro
        .fromTo(
          "[data-curtain-seam]",
          { scaleY: 0 },
          { scaleY: 1, duration: 0.5, ease: "power2.out" },
        )
        .to("[data-curtain-left]", { xPercent: -100, duration: 1.3, ease: "power4.inOut" }, "+=0.1")
        .to("[data-curtain-right]", { xPercent: 100, duration: 1.3, ease: "power4.inOut" }, "<")
        .to("[data-curtain-seam]", { opacity: 0, duration: 0.3 }, "<")
        .fromTo(
          "[data-hero-photo]",
          { scale: 1.12 },
          { scale: 1, duration: 1.8, ease: "power3.out" },
          "<",
        )
        .fromTo(
          "[data-hero-line]",
          { yPercent: 110 },
          { yPercent: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" },
          "-=1.1",
        )
        .fromTo(
          "[data-hero-fade]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" },
          "-=0.6",
        )
        .set("[data-curtain]", { display: "none" });

      // 2 · fio dourado que acompanha a leitura
      gsap.fromTo(
        "[data-thread]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-chapters]",
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.5,
          },
        },
      );

      // capítulos: desenho no scroll + texto entrando
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((ch) => {
        const paths = ch.querySelectorAll("[data-stroke]");
        gsap.to(paths, {
          strokeDashoffset: 0,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: ch, start: "top 80%", end: "center 45%", scrub: 0.6 },
        });
        gsap.fromTo(
          ch.querySelectorAll("[data-reveal]"),
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ch, start: "top 72%" },
          },
        );
        gsap.fromTo(
          ch.querySelector("[data-dot]"),
          { scale: 0 },
          {
            scale: 1,
            duration: 0.5,
            ease: "back.out(2.4)",
            scrollTrigger: { trigger: ch, start: "top 60%" },
          },
        );
      });

      // 3 · fundadores e Instagram
      gsap.fromTo(
        "[data-founders-photo]",
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-founders]", start: "top 70%" },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((n) =>
        gsap.fromTo(
          n,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: n, start: "top 85%" },
          },
        ),
      );
    }, el);

    return () => {
      ctx.revert();
      unlockScroll();
    };
  }, []);

  return (
    <div ref={root}>
      {/* ——— Abertura ——— */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="mx-auto grid min-h-[100svh] max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-24 md:grid-cols-[1.05fr_1fr] md:gap-16 md:py-24">
          {/* no celular o título vem antes da foto, para aparecer já na primeira tela */}
          <div>
            <p data-hero-fade className="label-caps text-brand">
              {STORY_INTRO.kicker}
            </p>
            <h1 className="mt-5 font-display text-[19vw] leading-[0.88] md:text-[7.5rem]">
              {STORY_INTRO.title.map((t, i) => (
                <span key={t} className="block overflow-hidden pb-[0.06em]">
                  <span
                    data-hero-line
                    className={`block ${i === 1 ? "italic text-brand-soft" : ""}`}
                  >
                    {t}
                  </span>
                </span>
              ))}
            </h1>
            <p
              data-hero-fade
              className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground"
            >
              {STORY_INTRO.lead}
            </p>
            <p
              data-hero-fade
              className="label-caps mt-10 flex items-center gap-3 text-muted-foreground"
            >
              <span className="h-px w-10 bg-brand" /> Role para conhecer
            </p>
          </div>

          <div>
            <div className="relative mx-auto aspect-[1132/1600] w-[min(78vw,420px)] overflow-hidden rounded-[2px] shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9)]">
              <img
                data-hero-photo
                src="/images/historia/fundadores-1.webp"
                alt="Paulo e Sonely, fundadores da barbearia, sorrindo um para o outro"
                width={1132}
                height={1600}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-3 border border-brand/40"
              />
            </div>
          </div>
        </div>

        {/* cortina (só na entrada; some sozinha) */}
        <div data-curtain aria-hidden className="pointer-events-none absolute inset-0 z-20 flex">
          <div data-curtain-left className="curtain-panel h-full w-1/2 border-r border-brand/50" />
          <div data-curtain-right className="curtain-panel h-full w-1/2 border-l border-brand/50" />
          <span
            data-curtain-seam
            className="absolute left-1/2 top-0 h-full w-px origin-top -translate-x-1/2 bg-brand"
          />
        </div>
      </section>

      {/* ——— Capítulos ——— */}
      <section data-chapters className="relative mx-auto max-w-5xl px-6 py-16 md:py-28">
        <span
          aria-hidden
          className="absolute bottom-0 left-[1.65rem] top-0 w-px bg-brand/15 md:left-1/2"
        />
        <span
          data-thread
          aria-hidden
          className="absolute bottom-0 left-[1.65rem] top-0 w-px origin-top bg-brand md:left-1/2"
        />

        <ol className="relative space-y-24 md:space-y-40">
          {chapters.map((c, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={c.title}
                data-chapter
                className="relative grid grid-cols-[2.4rem_1fr] gap-x-5 md:grid-cols-2 md:gap-x-24"
              >
                <span
                  data-dot
                  aria-hidden
                  className="absolute left-[1.65rem] top-2 h-3 w-3 -translate-x-1/2 rounded-full border border-brand bg-background md:left-1/2"
                />
                <div
                  className={`col-start-2 md:col-start-auto md:row-start-1 ${
                    right ? "md:col-start-2" : "md:col-start-1 md:text-right"
                  }`}
                >
                  <p data-reveal className="label-caps text-brand">
                    {String(i + 1).padStart(2, "0")} · {c.mark}
                  </p>
                  <h2 data-reveal className="mt-3 font-display text-4xl leading-tight md:text-5xl">
                    {c.title}
                  </h2>
                  <p
                    data-reveal
                    className={`mt-5 max-w-md leading-relaxed text-muted-foreground ${
                      right ? "" : "md:ml-auto"
                    }`}
                  >
                    {c.text}
                  </p>
                </div>
                <div
                  className={`col-start-2 mt-8 md:row-start-1 md:mt-0 ${
                    right ? "md:col-start-1 md:justify-self-end" : "md:col-start-2"
                  }`}
                >
                  <LineDrawing name={c.drawing} className="h-36 w-36 text-brand md:h-56 md:w-56" />
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ——— Fundadores ——— */}
      <section data-founders className="border-t border-border bg-section">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-20 md:py-32">
          <div data-founders-photo className="relative mx-auto w-[min(78vw,440px)]">
            <img
              src="/images/historia/fundadores-2.webp"
              alt="Paulo sentado e Sonely em pé com a mão no ombro dele"
              width={1132}
              height={1600}
              loading="lazy"
              className="h-auto w-full rounded-[2px]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-3 border border-brand/40"
            />
          </div>
          <div>
            <p data-up className="label-caps text-brand">
              Os fundadores
            </p>
            <blockquote
              data-up
              className="mt-6 font-display text-3xl italic leading-snug md:text-[2.6rem]"
            >
              “{FOUNDERS.quote}”
            </blockquote>
            <p data-up className="mt-8 max-w-md leading-relaxed text-muted-foreground">
              {FOUNDERS.thanks}
            </p>
            <p data-up className="mt-8 font-display text-2xl text-brand-soft">
              {FOUNDERS.signature}
            </p>
          </div>
        </div>
      </section>

      {/* ——— Instagram ——— */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
        <p data-up className="label-caps text-brand">
          Acompanhe o dia a dia
        </p>
        <a
          data-up
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => openExternal(e, INSTAGRAM_URL)}
          className="group mt-6 inline-block font-display text-[8.5vw] leading-tight transition-colors hover:text-brand-soft md:text-6xl"
        >
          @{INSTAGRAM_HANDLE}
          <span className="mx-auto mt-2 block h-px w-0 bg-brand transition-all duration-500 group-hover:w-full" />
        </a>
        <div data-up className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => openExternal(e, INSTAGRAM_URL)}
            className="btn-shine inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-brand-soft"
          >
            <Instagram className="h-5 w-5" /> Seguir no Instagram
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => openExternal(e, BOOKING_URL)}
            className="inline-flex items-center gap-2 rounded-lg border border-brand/60 px-6 py-3 font-medium text-brand-soft hover:border-brand-soft"
          >
            <Calendar className="h-5 w-5" /> Agendar horário
          </a>
        </div>
        <Link
          to="/"
          className="label-caps mt-16 inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar para o site
        </Link>
        <div className="mt-16 border-t border-border pt-6">
          <DevSignature />
        </div>
      </section>
    </div>
  );
}
