import { useEffect, useRef } from "react";
import gsap from "gsap";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { markIntroPlayed, shouldPlayIntro } from "@/lib/intro";

/**
 * Cena 1 · Entrada curta, uma vez por sessão, em no máximo 1,8s.
 * A tesoura do "&" é desenhada em traço dourado, as lâminas abrem e fecham uma vez
 * girando presas ao pivô e a cortina sobe, deixando o hero aparecer.
 * O scroll fica travado só durante esse tempo, e existe um botão "Pular".
 */
/** Mesmo tempo do failsafe em styles.css (.intro-on .intro-curtain). */
const INTRO_DEADLINE_MS = 2500;

export function IntroCurtain() {
  const curtain = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const node = curtain.current;
    if (!node) return;
    // Se o JavaScript chegou tarde (celular lento, internet ruim), o failsafe do CSS já
    // escondeu a cortina; tocar a abertura agora cobriria uma página que a pessoa já vê.
    const late = performance.now() > INTRO_DEADLINE_MS;
    if (!shouldPlayIntro() || late) {
      if (late) markIntroPlayed();
      // A classe intro-on (posta no <head> na primeira carga) continua no <html> durante a
      // navegação sem recarregar. Sem tirá-la, ao voltar da história para o início a
      // cortina remontava visível e travava a tela até o failsafe.
      document.documentElement.classList.remove("intro-on");
      return;
    }

    let finished = false;
    node.style.display = "flex";
    markIntroPlayed();
    lockScroll();

    const finish = () => {
      if (finished) return;
      finished = true;
      unlockScroll();
      node.style.display = "none";
    };

    const ctx = gsap.context(() => {
      gsap.to("[data-draw]", {
        strokeDashoffset: 0,
        duration: 0.36,
        stagger: 0.07,
        ease: "power2.out",
        delay: 0.08,
      });
      gsap.fromTo(
        "[data-screw]",
        { scale: 0, transformOrigin: "50% 50%" },
        { scale: 1, duration: 0.2, ease: "back.out(2)", delay: 0.38 },
      );
      gsap
        .timeline({ delay: 0.52 })
        .to("[data-blade-a]", {
          rotate: -18,
          svgOrigin: "20 20",
          duration: 0.18,
          ease: "power2.in",
        })
        .to(
          "[data-blade-b]",
          { rotate: 18, svgOrigin: "20 20", duration: 0.18, ease: "power2.in" },
          0,
        )
        .to("[data-blade-a]", { rotate: 0, svgOrigin: "20 20", duration: 0.17, ease: "power2.out" })
        .to(
          "[data-blade-b]",
          { rotate: 0, svgOrigin: "20 20", duration: 0.17, ease: "power2.out" },
          "<",
        );
      gsap.to(node, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.45,
        ease: "power3.inOut",
        delay: 0.95,
        onComplete: finish,
      });
    }, node);

    const safety = window.setTimeout(finish, 1450);

    const skipBtn = skip.current;
    const onSkip = () => {
      window.clearTimeout(safety);
      ctx.revert();
      finish();
    };
    skipBtn?.addEventListener("click", onSkip);

    return () => {
      window.clearTimeout(safety);
      skipBtn?.removeEventListener("click", onSkip);
      ctx.revert();
      finish();
    };
  }, []);

  return (
    <div
      ref={curtain}
      className="intro-curtain fixed inset-0 z-[120] items-center justify-center bg-background"
      style={{ clipPath: "inset(0 0 0 0)" }}
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-24 w-24 text-brand sm:h-32 sm:w-32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <g data-blade-a>
          <line
            data-draw
            x1="20"
            y1="20"
            x2="34"
            y2="7"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />
          <circle
            data-draw
            cx="10"
            cy="29"
            r="4"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        </g>
        <g data-blade-b>
          <line
            data-draw
            x1="20"
            y1="20"
            x2="34"
            y2="33"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />
          <circle
            data-draw
            cx="10"
            cy="11"
            r="4"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        </g>
        <circle data-screw cx="20" cy="20" r="2" fill="currentColor" stroke="none" />
      </svg>

      <button
        ref={skip}
        type="button"
        className="label-caps absolute bottom-8 right-8 border-b border-brand/40 pb-1 text-brand/70 transition-colors hover:text-brand"
      >
        Pular
      </button>
    </div>
  );
}
