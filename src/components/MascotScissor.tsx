import { useEffect, useRef, useState } from "react";
import { BOOKING_URL } from "@/data/services";

/**
 * Tesourinha mascote: flutua pela lateral da tela acompanhando o scroll,
 * com leve balanço e lâminas abrindo e fechando. Reage a hover/toque com
 * um pulinho e um balão "Bora agendar?".
 */
export function MascotScissor() {
  const [scrollRatio, setScrollRatio] = useState(0);
  const [excited, setExcited] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollRatio(max > 0 ? window.scrollY / max : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const react = () => {
    setExcited(true);
    setShowBubble(true);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setShowBubble(false), 2200);
    setTimeout(() => setExcited(false), 650);
  };

  // Move suavemente pela lateral direita conforme a rolagem (10% → 75% da altura)
  const top = 10 + scrollRatio * 65;

  return (
    <div
      className="fixed right-3 z-40 hidden select-none sm:block"
      style={{ top: `${top}%`, transition: "top 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
    >
      <div className="relative">
        {showBubble && (
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-bubble-pop absolute -left-44 top-1/2 -translate-y-1/2 rounded-xl border border-gold/40 bg-card px-3 py-2 text-xs font-medium text-foreground shadow-lg"
          >
            Bora agendar? ✂️
            <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-gold/40 bg-card" />
          </a>
        )}
        <button
          type="button"
          aria-label="Mascote tesourinha — agendar horário"
          onClick={react}
          onMouseEnter={react}
          className={`animate-float-sway block cursor-pointer ${excited ? "animate-mascot-hop" : ""}`}
        >
          <svg width="72" height="72" viewBox="0 0 64 64" fill="none">
            {/* Lâmina superior com olhinho */}
            <g className="animate-blade-a">
              <path d="M32 32 L56 20" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="16" cy="39" r="8" stroke="var(--gold)" strokeWidth="3.5" />
              <path d="M23 35 L32 32" stroke="var(--gold)" strokeWidth="3.5" />
              <circle cx="50" cy="22.5" r="1.6" fill="var(--foreground)" />
            </g>
            {/* Lâmina inferior com olhinho */}
            <g className="animate-blade-b">
              <path d="M32 32 L56 44" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="16" cy="25" r="8" stroke="var(--gold)" strokeWidth="3.5" />
              <path d="M23 29 L32 32" stroke="var(--gold)" strokeWidth="3.5" />
              <circle cx="50" cy="41.5" r="1.6" fill="var(--foreground)" />
            </g>
            <circle cx="32" cy="32" r="2.5" fill="var(--gold)" />
          </svg>
        </button>
      </div>
    </div>
  );
}
