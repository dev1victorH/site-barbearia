import { useEffect, useRef, useState } from "react";
import { BOOKING_URL } from "@/data/services";

const SIZE = 64;

/**
 * Tesourinha mascote em pé: percorre a tela em "S" acompanhando o scroll
 * (x = seno do progresso, suavizado por lerp), olha para onde vai e fica
 * respirando/piscando quando parada. Hover/toque: pulinho + balão. Clique: agenda.
 */
export function MascotScissor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [moving, setMoving] = useState(false);
  const [excited, setExcited] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = { x: 0, y: 0 };
    let first = true;
    let raf = 0;
    let lastFacing = 1;
    let lastMoving = false;

    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const minX = 24;
      const maxX = w - SIZE - 96; // longe do botão do WhatsApp
      const x = minX + ((Math.sin(p * Math.PI * 4 - Math.PI / 2) + 1) / 2) * (maxX - minX);
      const y = h * 0.15 + p * (h * 0.6);
      return { x, y };
    };

    const tick = () => {
      const t = target();
      if (first || reduced) {
        pos.x = t.x;
        pos.y = t.y;
        first = false;
      }
      const dx = t.x - pos.x;
      pos.x += dx * 0.08;
      pos.y += (t.y - pos.y) * 0.08;
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      const isMoving = Math.abs(dx) > 0.6;
      if (isMoving !== lastMoving) {
        lastMoving = isMoving;
        setMoving(isMoving);
      }
      if (Math.abs(dx) > 1.5) {
        const f = dx > 0 ? 1 : -1;
        if (f !== lastFacing) {
          lastFacing = f;
          setFacing(f);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const react = () => {
    setExcited(true);
    setShowBubble(true);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setShowBubble(false), 2200);
    setTimeout(() => setExcited(false), 650);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-40 hidden overflow-hidden sm:block">
      <div ref={wrapRef} className="absolute left-0 top-0 will-change-transform">
        <div className="relative">
          {showBubble && (
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-bubble-pop pointer-events-auto absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-gold/40 bg-card px-3 py-2 text-xs font-medium text-foreground shadow-lg"
            >
              Bora agendar? ✂️
            </a>
          )}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mascote tesourinha — agendar horário"
            onMouseEnter={react}
            onTouchStart={react}
            className={`pointer-events-auto block cursor-pointer ${excited ? "animate-mascot-hop" : ""}`}
          >
            <div
              style={{ transform: `scaleX(${facing})`, transition: "transform 0.3s ease" }}
            >
              <svg
                width={SIZE}
                height={SIZE * 1.25}
                viewBox="0 0 64 80"
                fill="none"
                className={moving ? "animate-m-walk" : "animate-m-breathe"}
              >
                {/* Lâminas (pontas para cima) */}
                <g className={moving ? "" : "animate-m-blade-l"}>
                  <path d="M32 42 L 22 6 Q 21 3 24 5 L 35 40 Z" fill="var(--gold)" stroke="var(--background)" strokeWidth="1" />
                  <circle cx="22" cy="58" r="8" stroke="var(--gold)" strokeWidth="3.5" fill="var(--background)" />
                  <path d="M25 51 L 31 43" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
                </g>
                <g className={moving ? "" : "animate-m-blade-r"}>
                  <path d="M32 42 L 42 6 Q 43 3 40 5 L 29 40 Z" fill="var(--gold)" stroke="var(--background)" strokeWidth="1" />
                  <circle cx="42" cy="58" r="8" stroke="var(--gold)" strokeWidth="3.5" fill="var(--background)" />
                  <path d="M39 51 L 33 43" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
                </g>
                {/* Rosto no pivô (olhos deslocados para a frente) */}
                <circle cx="32" cy="32" r="9" fill="var(--foreground)" stroke="var(--gold)" strokeWidth="1.5" />
                <g className="animate-m-blink">
                  <ellipse cx="31" cy="30" rx="1.6" ry="2.2" fill="var(--background)" />
                  <ellipse cx="36" cy="30" rx="1.6" ry="2.2" fill="var(--background)" />
                </g>
                <path d="M30 35 Q 33 37.5 36 35" stroke="var(--background)" strokeWidth="1.3" strokeLinecap="round" />
                {/* Bracinhos */}
                <path d="M23 38 L 15 44" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
                <path d="M41 38 L 49 44" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
                {/* Perninhas */}
                <path d="M22 66 L 20 76 L 16 76" stroke="var(--foreground)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M42 66 L 44 76 L 48 76" stroke="var(--foreground)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
