import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { BrandLogo } from "./BrandLogo";
import { OpenStatusBadge } from "./OpenStatusBadge";
import { RevealLines } from "./RevealLines";
import { BOOKING_URL } from "@/data/services";
import { shouldPlayIntro } from "@/lib/intro";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/** Tesourinha que abre e fecha devagar: as duas metades giram no mesmo parafuso. */
function CuttingScissors({ className }: { className?: string }) {
  const half = (flip: boolean) => (
    // espelho no <g> de fora; o giro (CSS) no de dentro, para um não apagar o outro
    <g transform={flip ? "matrix(1 0 0 -1 0 32)" : undefined}>
      <g className="scissor-half" style={{ transformOrigin: "27px 16px" }}>
        {/* lâmina */}
        <path
          d="M25 16.6 C 38 12.2, 52 11.8, 62 15 C 52 15.7, 39 16.3, 25 16.6 Z"
          fill="currentColor"
        />
        {/* cabo até a argola do lado oposto */}
        <path
          d="M27 16 L 15.5 22.6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <ellipse
          cx="10.5"
          cy="24.6"
          rx="5.6"
          ry="4.4"
          stroke="currentColor"
          strokeWidth="2.2"
          fill="none"
        />
      </g>
    </g>
  );
  return (
    <svg viewBox="0 0 64 32" className={className} aria-hidden="true">
      {half(false)}
      {half(true)}
      <circle cx="27" cy="16" r="1.9" fill="currentColor" />
    </svg>
  );
}

/** Tipografia do nome gigante, compartilhada pelas duas camadas sobrepostas. */
const WORDMARK_TYPE = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(2.4rem, 13vw, 12rem)",
  letterSpacing: "0.06em",
  fontWeight: 600,
  lineHeight: 0.9,
} as const;

/** Rótulo "Barbearia" + tesoura que fica acima do nome. */
function WordmarkLabel({
  className,
  ref,
}: {
  className?: string;
  ref?: React.Ref<HTMLSpanElement>;
}) {
  return (
    <span
      ref={ref}
      className={cn(
        "mb-[0.3em] flex items-center gap-3 self-start pl-[0.08em] font-display text-[max(0.16em,0.8rem)] uppercase tracking-[0.42em] text-paper sm:mb-[0.18em]",
        className,
      )}
      style={{ WebkitTextFillColor: "currentColor", lineHeight: 1 }}
    >
      Barbearia
      <CuttingScissors className="h-[2.1em] w-[4.2em] text-brand-soft" />
    </span>
  );
}

const ZOOM = 1.6;
const ORIGIN_X = 0.47;
const ORIGIN_Y = 0.62;

/**
 * Cenas 2 e 3 · hero preso (200vh no desktop, 150vh no celular).
 * Rolar: o texto perde a nitidez e sobe, a foto dá zoom em direção à cadeira,
 * o vapor sobe, abre e revela o wordmark enorme com a MESMA foto dentro das letras
 * (recorte alinhado com o fundo), até tudo se dissolver no creme da próxima seção.
 */
export function HeroScene() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const logoBox = useRef<HTMLDivElement>(null);
  const logoText = useRef<HTMLDivElement>(null);
  const sub = useRef<HTMLSpanElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const steamA = useRef<HTMLDivElement>(null);
  const steamB = useRef<HTMLDivElement>(null);
  const steamC = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rootEl = root.current;
    const stageEl = stage.current;
    const photoEl = photo.current;
    const textEl = logoText.current;
    if (!rootEl || !stageEl || !photoEl || !textEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rootEl.style.height = "100svh";
      photoEl.style.opacity = "1";
      for (const el of [
        logoBox.current,
        paper.current,
        steamA.current,
        steamB.current,
        steamC.current,
      ]) {
        if (el) el.style.display = "none";
      }
      return;
    }

    // Recorte da foto dentro das letras = recorte do fundo já ampliado (sem salto).
    const align = () => {
      const nw = photoEl.naturalWidth || 1920;
      const nh = photoEl.naturalHeight || 1080;
      const bw = stageEl.clientWidth;
      const bh = stageEl.clientHeight;
      const s = Math.max(bw / nw, bh / nh);
      const w = nw * s;
      const h = nh * s;
      const ox = (bw - w) / 2;
      const oy = (bh - h) / 2;
      const px = bw * ORIGIN_X + ZOOM * (ox - bw * ORIGIN_X);
      const py = bh * ORIGIN_Y + ZOOM * (oy - bh * ORIGIN_Y);
      textEl.style.backgroundSize = `cover, ${w * ZOOM}px ${h * ZOOM}px`;
      textEl.style.backgroundPosition = `center, ${px}px ${py}px`;
    };
    align();
    const ro = new ResizeObserver(align);
    ro.observe(stageEl);
    photoEl.addEventListener("load", align);

    // O desfoque animado é o efeito mais caro no Safari do celular: lá o texto só sobe e some.
    const blurOut = window.matchMedia("(min-width: 768px)").matches;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: rootEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // autoAlpha: ao sumir, o texto também fica visibility:hidden, e os botões invisíveis
      // não recebem clique nem foco por baixo do letreiro
      tl.to(
        copy.current,
        {
          yPercent: -14,
          autoAlpha: 0,
          ...(blurOut ? { filter: "blur(10px)" } : {}),
          duration: 0.3,
        },
        0,
      )
        .to(photoEl, { scale: ZOOM, duration: 0.55 }, 0)
        .fromTo(
          steamA.current,
          { yPercent: 70, opacity: 0 },
          { yPercent: -30, opacity: 0.5, duration: 0.36 },
          0.06,
        )
        .fromTo(
          steamB.current,
          { yPercent: 95, opacity: 0 },
          { yPercent: -15, opacity: 0.42, duration: 0.36 },
          0.14,
        )
        // o vapor abre e a foto de fundo recua, deixando as letras acenderem
        .to(steamA.current, { opacity: 0, duration: 0.18 }, 0.48)
        .to(steamB.current, { opacity: 0, duration: 0.18 }, 0.5)
        .to(photoEl, { opacity: 0.16, duration: 0.2 }, 0.46)
        .fromTo(logoBox.current, { opacity: 0 }, { opacity: 1, duration: 0.26 }, 0.5)
        // o nome aparece num degradê que corre da esquerda para a direita
        .fromTo(textEl, { "--reveal": 0 }, { "--reveal": 1, duration: 0.24 }, 0.52)
        .fromTo(sub.current, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.18 }, 0.66)
        .to(logoBox.current, { scale: 1.07, duration: 0.22 }, 0.74)
        .fromTo(
          steamC.current,
          { yPercent: 45, opacity: 0 },
          { opacity: 0.6, yPercent: -25, duration: 0.26 },
          0.76,
        )
        // creme no último ~23% da rolagem; a seção dos donos sobe por cima desse trecho
        .to(paper.current, { opacity: 1, duration: 0.24 }, 0.8);
    }, rootEl);

    return () => {
      ro.disconnect();
      photoEl.removeEventListener("load", align);
      ctx.revert();
    };
  }, []);

  // O letreiro (texto vazado com a foto) reaproveita a mesma versão da foto que o navegador
  // escolheu no srcSet, em vez de baixar a de 1920px também no celular.
  const [wordmarkSrc, setWordmarkSrc] = useState<string | null>(null);
  useEffect(() => {
    const img = photo.current;
    if (!img) return;
    const pick = () => setWordmarkSrc(img.currentSrc || img.src);
    if (img.complete && img.naturalWidth > 0) pick();
    else img.addEventListener("load", pick, { once: true });
    return () => img.removeEventListener("load", pick);
  }, []);

  return (
    <div ref={root} id="inicio" className="relative h-[150svh] md:h-[200svh]">
      <div
        ref={stage}
        data-pause-offscreen
        className="sticky top-0 h-svh overflow-hidden bg-background"
      >
        <img
          ref={photo}
          src="/images/hero-barbearia-noite.webp"
          srcSet="/images/hero-barbearia-noite-768.webp 768w, /images/hero-barbearia-noite-1280.webp 1280w, /images/hero-barbearia-noite.webp 1920w"
          sizes="100vw"
          width={1920}
          height={1088}
          alt="Interior da barbearia Paulo e Sonely à noite, com luz quente"
          fetchPriority="high"
          className="hero-photo absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ transformOrigin: "50% 62%" }}
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

        <div
          ref={copy}
          className="relative z-10 flex h-full flex-col will-change-[opacity,transform] md:will-change-[filter,opacity,transform]"
        >
          <header className="flex items-center justify-center px-6 pt-5">
            <BrandLogo className="h-24 sm:h-28" />
          </header>

          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="label-caps text-brand">Barbearia Paulo e Sonely</span>
            <RevealLines
              as="h1"
              onMount
              keepVisible
              delay={shouldPlayIntro() ? 1.0 : 0.2}
              lines={["Tradição,", "estilo e cuidado", "em cada corte"]}
              className="mt-5 font-display text-5xl font-medium leading-[1.02] sm:text-7xl"
            />
            <div className="my-7 h-px w-20 bg-brand/60" />
            <div className="flex flex-wrap items-center justify-center gap-4">
              <AnimatedButton href={BOOKING_URL} size="lg" pulse>
                <Calendar className="h-5 w-5" /> Agendar horário
              </AnimatedButton>
              <AnimatedButton href="#servicos" size="lg" variant="outline">
                Ver serviços
              </AnimatedButton>
            </div>
            <OpenStatusBadge className="mt-6" />
          </div>

          {/* Convite discreto para rolar: some junto com o texto na primeira rolagem */}
          <div aria-hidden="true" className="scroll-hint flex flex-col items-center gap-2 pb-5">
            <span className="label-caps text-foreground/60">Role</span>
            <span className="scroll-hint-line" />
          </div>
        </div>

        <div
          ref={steamA}
          aria-hidden="true"
          className="steam-layer"
          style={{
            zIndex: 15,
            background:
              "radial-gradient(58% 54% at 22% 102%, rgb(244 244 246 / 0.3), transparent 80%), radial-gradient(48% 46% at 62% 102%, rgb(244 244 246 / 0.22), transparent 82%)",
          }}
        />
        <div
          ref={steamB}
          aria-hidden="true"
          className="steam-layer"
          style={{
            zIndex: 16,
            background:
              "radial-gradient(54% 50% at 78% 102%, rgb(244 244 246 / 0.26), transparent 80%), radial-gradient(44% 42% at 36% 102%, rgb(201 164 92 / 0.16), transparent 82%)",
          }}
        />

        {/* Esta camada e a "paper" cobrem a tela inteira mesmo transparentes: sem
            pointer-events-none elas engolem o clique nos botões do hero. */}
        <div
          ref={logoBox}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(80% 60% at 50% 46%, rgb(10 11 13 / 0.97), transparent 86%)",
            }}
          />
          <div
            ref={logoText}
            className="wordmark-photo wordmark-reveal absolute inset-0 flex items-center justify-center"
            style={{
              backgroundImage: `${wordmarkSrc ? `url(${wordmarkSrc}), ` : ""}linear-gradient(180deg, #f4f4f6, #c9a45c)`,
              backgroundBlendMode: "screen",
              filter: "drop-shadow(0 6px 26px rgb(5 6 8 / 0.9))",
              ...WORDMARK_TYPE,
            }}
          >
            {/* Nome em escada: "Barbearia" + tesoura em cima, PAULO à esquerda, "& SONELY" à direita */}
            <div className="inline-flex flex-col">
              {/* só reserva o espaço: o rótulo de verdade fica na camada irmã, fora do recorte */}
              <WordmarkLabel className="invisible" />
              <span className="block self-start">PAULO</span>
              <span className="flex items-baseline gap-[0.14em] self-end pl-[1.2em]">
                <span
                  className="font-display italic text-brand"
                  style={{
                    WebkitTextFillColor: "currentColor",
                    fontSize: "0.9em",
                    letterSpacing: 0,
                  }}
                >
                  &amp;
                </span>
                <span className="block">SONELY</span>
              </span>
            </div>
          </div>

          {/* Rótulo "Barbearia" + tesoura numa camada própria, com o mesmo layout.
              Dentro do recorte de texto (background-clip: text) um filho animado
              era pintado uma segunda vez no canto superior esquerdo da tela. */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={WORDMARK_TYPE}
          >
            <div className="inline-flex flex-col">
              <WordmarkLabel ref={sub} className="opacity-0" />
              <span className="invisible block self-start">PAULO</span>
              <span className="invisible flex items-baseline gap-[0.14em] self-end pl-[1.2em]">
                <span style={{ fontSize: "0.9em", letterSpacing: 0 }} className="italic">
                  &amp;
                </span>
                <span className="block">SONELY</span>
              </span>
            </div>
          </div>
        </div>

        <div
          ref={steamC}
          aria-hidden="true"
          className="steam-layer z-[18]"
          style={{
            background:
              "radial-gradient(64% 58% at 48% 102%, rgb(244 244 246 / 0.4), transparent 82%), radial-gradient(52% 50% at 18% 102%, rgb(244 244 246 / 0.26), transparent 84%), radial-gradient(52% 50% at 84% 102%, rgb(244 244 246 / 0.26), transparent 84%)",
          }}
        />

        <div
          ref={paper}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 bg-paper opacity-0"
        />
      </div>
    </div>
  );
}
