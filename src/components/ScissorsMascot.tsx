import { useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { BOOKING_URL } from "@/data/services";
import { usePivotRotation } from "./usePivotRotation";

const PX = 60;
const PY = 80;

/** Calcula a posição do mascote (canto superior esquerdo) para um progresso de scroll. */
export function mascotPosition(p: number, w: number, h: number, size: number) {
  const hgt = size * (160 / 120);
  const minX = Math.max(16, w * 0.06);
  const maxX = Math.min(w - size - 16, w * 0.8);
  const x = minX + ((Math.sin(p * Math.PI * 4 - Math.PI / 2) + 1) / 2) * (maxX - minX);
  let y = h * (0.18 + 0.52 * p) + Math.sin(p * Math.PI * 12) * 20;
  y = Math.min(Math.max(16, y), h - hgt - 16);
  // Zona do botão do WhatsApp (canto inferior direito, 100x100)
  if (x + size > w - 116) y = Math.min(y, h - 116 - hgt);
  return { x, y };
}

export function ScissorsMascot() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const dims = useRef({ w: 1280, h: 800, size: 72 });
  const [size, setSize] = useState(72);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onResize = () => {
      const s = window.innerWidth < 640 ? 52 : 72;
      dims.current = { w: window.innerWidth, h: window.innerHeight, size: s };
      setSize(s);
    };
    onResize();
    setReady(true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const rawX = useTransform(scrollYProgress, (p) => {
    const d = dims.current;
    return mascotPosition(p, d.w, d.h, d.size).x;
  });
  const rawY = useTransform(scrollYProgress, (p) => {
    const d = dims.current;
    return mascotPosition(p, d.w, d.h, d.size).y;
  });
  const x = useSpring(rawX, { stiffness: 60, damping: 18 });
  const y = useSpring(rawY, { stiffness: 60, damping: 18 });

  // Direção e estado de movimento
  const [facing, setFacing] = useState<1 | -1>(1);
  const [moving, setMoving] = useState(false);
  const lastX = useRef(0);
  const stopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useMotionValueEvent(x, "change", (v) => {
    const dx = v - lastX.current;
    lastX.current = v;
    if (Math.abs(dx) > 0.4) {
      setFacing(dx > 0 ? 1 : -1);
      setMoving(true);
      if (stopTimer.current) clearTimeout(stopTimer.current);
      stopTimer.current = setTimeout(() => setMoving(false), 400);
    }
  });

  // Lâminas: um único valor espelhado nas duas peças, sempre presas ao pivô
  const blade = useMotionValue(0);
  const leftRef = useRef<SVGGElement>(null);
  const rightRef = useRef<SVGGElement>(null);
  usePivotRotation(leftRef, blade, PX, PY, -1);
  usePivotRotation(rightRef, blade, PX, PY, 1);

  const [excited, setExcited] = useState(false);
  const [bubble, setBubble] = useState(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduce) return;
    const c = excited
      ? animate(blade, [0, -10, 4, -10, 4, 0], { duration: 0.6 })
      : moving
        ? animate(blade, [0, 5, 0], { duration: 0.3, repeat: Infinity })
        : animate(blade, [0, 2, 0], { duration: 2, repeat: Infinity, ease: "easeInOut" });
    return () => c.stop();
  }, [excited, moving, reduce, blade]);

  // Piscadas a cada 3–5s e aceno ocasional
  const [blink, setBlink] = useState(false);
  const [wave, setWave] = useState(false);
  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    const schedule = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 120);
        if (Math.random() < 0.3) {
          setWave(true);
          setTimeout(() => setWave(false), 1200);
        }
        schedule();
      }, 3000 + Math.random() * 2000);
    };
    schedule();
    return () => clearTimeout(t);
  }, [reduce]);

  const react = () => {
    setExcited(true);
    setBubble(true);
    setTimeout(() => setExcited(false), 650);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(false), 2500);
  };

  if (!ready) return null;
  const walking = moving && !reduce;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <motion.div style={{ x, y }} className="absolute left-0 top-0 will-change-transform">
        <div className="relative">
          <AnimatePresence>
            {bubble && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4 }}
                className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-foreground px-3 py-1.5 text-xs font-medium text-background shadow-lg"
              >
                Bora agendar? ✂️
              </motion.span>
            )}
          </AnimatePresence>
          <motion.a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mascote tesourinha: agendar horário"
            onMouseEnter={react}
            onTouchStart={react}
            animate={{ y: excited ? -12 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 12 }}
            className="pointer-events-auto block cursor-pointer"
          >
            <motion.div animate={{ scaleX: facing }} transition={{ duration: 0.2 }}>
              <motion.svg
                width={size}
                height={size * (160 / 120)}
                viewBox="0 0 120 160"
                fill="none"
                style={{ originX: 0.5, originY: 1 }}
                animate={
                  reduce
                    ? undefined
                    : walking
                      ? { rotate: 7, scaleY: 1 }
                      : { rotate: 0, scaleY: [1, 1.03, 1] }
                }
                transition={
                  walking
                    ? { duration: 0.2 }
                    : { scaleY: { duration: 2, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 0.3 } }
                }
                className="drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]"
              >
                {/* Pés: hastes + argolas (animam a caminhada) */}
                <motion.g
                  animate={walking ? { y: [0, -4, 0, 4, 0] } : { y: 0 }}
                  transition={walking ? { duration: 0.3, repeat: Infinity } : { duration: 0.2 }}
                >
                  <path d="M52 100 L 44 124" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" />
                  <ellipse cx="40" cy="138" rx="13" ry="9.5" stroke="var(--gold)" strokeWidth="5" fill="var(--background)" />
                </motion.g>
                <motion.g
                  animate={walking ? { y: [0, 4, 0, -4, 0] } : { y: 0 }}
                  transition={walking ? { duration: 0.3, repeat: Infinity } : { duration: 0.2 }}
                >
                  <path d="M68 100 L 76 124" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" />
                  <ellipse cx="80" cy="138" rx="13" ry="9.5" stroke="var(--gold)" strokeWidth="5" fill="var(--background)" />
                  <path d="M90 146 C 96 152, 100 154, 106 152" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
                </motion.g>

                {/* Lâminas em "V" (orelhinhas) */}
                <g ref={leftRef}>
                  <path d="M58 72 L 34 12 Q 32 6 37 9 L 66 70 Z" fill="var(--gold-soft)" stroke="var(--background)" strokeWidth="1.5" />
                </g>
                <g ref={rightRef}>
                  <path d="M62 72 L 86 12 Q 88 6 83 9 L 54 70 Z" fill="var(--gold-soft)" stroke="var(--background)" strokeWidth="1.5" />
                </g>

                {/* Bracinhos */}
                <path d="M36 88 C 28 92, 24 98, 20 106" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
                <motion.path
                  d="M84 88 C 92 92, 96 98, 100 106"
                  stroke="var(--gold)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  style={{ originX: 0, originY: 0 }}
                  animate={wave && !walking ? { rotate: [0, -70, -50, -70, 0] } : { rotate: 0 }}
                  transition={{ duration: 1.1 }}
                />

                {/* Rosto no pivô */}
                <ellipse cx={PX} cy={84} rx="26" ry="22" fill="var(--gold)" stroke="var(--background)" strokeWidth="2.5" />
                <ellipse cx="44" cy="92" rx="5" ry="3" fill="var(--blush)" opacity="0.45" />
                <ellipse cx="76" cy="92" rx="5" ry="3" fill="var(--blush)" opacity="0.45" />
                <motion.g
                  style={{ originY: 0.5 }}
                  animate={{ scaleY: blink ? 0.1 : 1 }}
                  transition={{ duration: 0.06 }}
                >
                  <circle cx="51" cy="80" r="7" fill="var(--foreground)" />
                  <circle cx="69" cy="80" r="7" fill="var(--foreground)" />
                  <circle cx="52.5" cy="81" r="3.6" fill="var(--background)" />
                  <circle cx="70.5" cy="81" r="3.6" fill="var(--background)" />
                  <circle cx="54" cy="79" r="1.3" fill="var(--foreground)" />
                  <circle cx="72" cy="79" r="1.3" fill="var(--foreground)" />
                </motion.g>
                <path d="M53 94 Q 60 99 67 94" stroke="var(--background)" strokeWidth="2" strokeLinecap="round" />
              </motion.svg>
            </motion.div>
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}
