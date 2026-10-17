import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import { BrandLogo } from "./BrandLogo";
import { RevealLines } from "./RevealLines";
import { BOOKING_URL } from "@/data/services";
import { shouldPlayIntro } from "@/lib/intro";

gsap.registerPlugin(ScrollTrigger);

/** "e" desenhado como tesoura: a argola é a barriga da letra, a lâmina é o traço do meio. */
function ScissorsE({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {/* argola aberta embaixo à direita, como o "e" */}
      <path d="M44 31 A16 16 0 1 0 39.5 42.5" strokeWidth="3.6" />
      {/* lâmina inferior: traço do meio do "e", passando da argola */}
      <path d="M12 31 L56 31" strokeWidth="2.8" />
      {/* lâmina superior aberta */}
      <path d="M30 31 L55 19" strokeWidth="2.4" />
      {/* parafuso */}
      <circle cx="30" cy="31" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

const ZOOM = 1.6;
const ORIGIN_X = 0.5;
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
  const sub = useRef<HTMLDivElement>(null);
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
      for (const el of [logoBox.current, paper.current, steamA.current, steamB.current, steamC.current]) {
        if (el) el.style.display = "none";
      }
      return;
    }

    // A foto chega invisível da servidor (tela carvão antes da hidratação):
    // se a cortina vai tocar, ela já acende por baixo; senão, ela surge suave.
    if (shouldPlayIntro()) {
      gsap.set(photoEl, { opacity: 1 });
    } else {
      gsap.to(photoEl, { opacity: 1, duration: 0.9, ease: "power2.out" });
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

      tl.to(copy.current, { yPercent: -14, opacity: 0, filter: "blur(10px)", duration: 0.3 }, 0)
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
        .to(paper.current, { opacity: 1, duration: 0.24 }, 0.8);
    }, rootEl);

    return () => {
      ro.disconnect();
      photoEl.removeEventListener("load", align);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className="relative h-[150svh] md:h-[200svh]">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden bg-background">
        <img
          ref={photo}
          src="/images/hero.webp"
          alt="Interior da barbearia Paulo e Soneli, com cadeira, espelho e luz quente"
          className="hero-photo absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ transformOrigin: "50% 62%", opacity: 0 }}
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

        <div
          ref={copy}
          className="relative z-10 flex h-full flex-col will-change-[filter,opacity,transform]"
        >
          <header className="flex items-center justify-center px-6 pt-5">
            <BrandLogo className="h-24 sm:h-28" />
          </header>

          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="label-caps text-brand">Barbearia Paulo e Soneli</span>
            <RevealLines
              as="h1"
              onMount
              delay={shouldPlayIntro() ? 1.6 : 0.2}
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
              "radial-gradient(54% 50% at 78% 102%, rgb(244 244 246 / 0.26), transparent 80%), radial-gradient(44% 42% at 36% 102%, rgb(240 124 180 / 0.16), transparent 82%)",
          }}
        />

        <div ref={logoBox} aria-hidden="true" className="absolute inset-0 z-20 opacity-0">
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
              backgroundImage: "url(/images/hero.webp), linear-gradient(180deg, #f4f4f6, #f07cb4)",
              backgroundBlendMode: "screen",
              filter: "drop-shadow(0 6px 26px rgb(5 6 8 / 0.9))",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.4rem, 13vw, 12rem)",
              letterSpacing: "0.06em",
              fontWeight: 600,
              lineHeight: 0.9,
            }}
          >
            {/* Nome em escada: PAULO à esquerda, o "e" de tesoura e SONELI deslocados à direita */}
            <div className="inline-flex flex-col">
              <span className="block self-start">PAULO</span>
              <span className="flex items-center gap-[0.12em] self-end pl-[1.2em]">
                <ScissorsE className="h-[0.78em] w-[0.78em] shrink-0 -translate-y-[0.02em] text-brand" />
                <span className="block">SONELI</span>
              </span>
            </div>
          </div>
          <div
            ref={sub}
            className="label-caps absolute inset-x-0 bottom-[11%] text-center font-display text-lg text-paper opacity-0 sm:text-2xl"
          >
            Barbearia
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

        <div ref={paper} aria-hidden="true" className="absolute inset-0 z-40 bg-paper opacity-0" />
      </div>
    </div>
  );
}
