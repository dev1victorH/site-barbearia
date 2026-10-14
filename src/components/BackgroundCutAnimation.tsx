import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { usePivotRotation } from "./usePivotRotation";

const CYCLE = 4;
// Pivô da tesoura
const PX = 330;
const PY = 120;
// Linha do tempo (fração do ciclo de 4s): entra, 3 cortes (abre 0,4s / snap 0,15s), recua
const T = [0, 0.1, 0.2, 0.2375, 0.3, 0.4, 0.4375, 0.5, 0.6, 0.6375, 1];
const OPEN = [0, 0, 14, 0, 0, 14, 0, 0, 14, 0, 0];
const SNAPS = [0.2375, 0.4375, 0.6375];

const strands = [
  "M282 124 C 255 100, 205 98, 160 128",
  "M284 132 C 255 110, 210 108, 166 136",
  "M278 138 C 250 120, 212 118, 172 144",
  "M270 128 C 240 112, 196 114, 150 146",
  "M262 140 C 234 128, 196 130, 156 160",
  "M250 134 C 222 124, 186 130, 146 170",
  "M240 146 C 212 140, 180 148, 144 186",
  "M226 142 C 200 140, 170 152, 140 200",
  "M214 154 C 190 154, 166 168, 142 214",
];
const sideFade = [
  "M196 188 l -8 14",
  "M206 192 l -6 12",
  "M178 196 l -6 12",
  "M188 208 l -4 9",
  "M168 214 l -4 9",
  "M200 210 l -3 7",
];
const bits = [
  { x: 0, r: 40, d: "M0 0 l 7 3" },
  { x: 5, r: -30, d: "M0 0 l 6 -4" },
  { x: -4, r: 60, d: "M0 0 l 8 2" },
  { x: 9, r: -50, d: "M0 0 l 5 5" },
];

export function BackgroundCutAnimation() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.16, 0]);

  const open = useMotionValue(0);
  const topRef = useRef<SVGGElement>(null);
  const botRef = useRef<SVGGElement>(null);
  usePivotRotation(topRef, open, PX, PY, -1);
  usePivotRotation(botRef, open, PX, PY, 1);

  useEffect(() => {
    if (reduce) return;
    const c = animate(open, OPEN, {
      duration: CYCLE,
      times: T,
      ease: "easeInOut",
      repeat: Infinity,
    });
    return () => c.stop();
  }, [reduce, open]);

  const loop = { duration: CYCLE, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity: reduce ? 0.16 : opacity }}
      className="pointer-events-none absolute left-1/2 top-[14vh] z-0 w-[240px] -translate-x-1/2 sm:left-auto sm:right-[6%] sm:top-[10vh] sm:w-[380px] sm:translate-x-0"
    >
      <svg viewBox="0 0 400 400" fill="none" className="h-auto w-full">
        <defs>
          <linearGradient id="cut-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--warm-gray)" />
            <stop offset="50%" stopColor="var(--gold-soft)" />
            <stop offset="100%" stopColor="var(--warm-gray)" />
          </linearGradient>
        </defs>

        {/* Busto de perfil (olhando para a direita) */}
        <g stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M150 340 C 146 300, 128 256, 132 206 C 136 150, 186 116, 240 122 C 278 128, 292 160, 290 192 L 302 216 C 305 222, 300 226, 293 226 L 292 244 C 292 258, 280 266, 260 264 L 254 300 L 258 340" />
          <path d="M190 196 C 178 192, 176 222, 190 228 C 196 222, 196 204, 190 196" />
        </g>

        {/* Penteado: mechas do topete até a nuca */}
        <motion.g
          stroke="var(--gold)"
          strokeWidth="1.3"
          strokeLinecap="round"
          style={{ originX: 0, originY: 0.5 }}
          animate={reduce ? undefined : { scaleX: [1, 1, 0.985, 0.985, 0.97, 0.97, 0.955, 0.955, 1] }}
          transition={{ ...loop, times: [0, 0.22, 0.24, 0.42, 0.44, 0.62, 0.64, 0.8, 0.95] }}
        >
          {strands.map((d) => (
            <path key={d} d={d} />
          ))}
        </motion.g>
        <g stroke="var(--gold)" strokeWidth="1.1" strokeLinecap="round" opacity="0.8">
          {sideFade.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>

        {/* Pedacinhos de cabelo caindo a cada corte */}
        {!reduce &&
          SNAPS.map((s, ci) => (
            <g key={s} transform={`translate(${282 - ci * 8} 126)`}>
              {bits.map((b, i) => (
                <motion.path
                  key={i}
                  d={b.d}
                  stroke="var(--gold)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: [0, 20, 50, 80],
                    x: [b.x, b.x + 6, b.x - 4, b.x + 3],
                    rotate: [0, b.r * 0.5, b.r, b.r * 1.4],
                  }}
                  transition={{
                    duration: 1.2,
                    delay: s * CYCLE + i * 0.03,
                    repeat: Infinity,
                    repeatDelay: CYCLE - 1.2,
                    ease: "easeIn",
                  }}
                />
              ))}
            </g>
          ))}

        {/* Tesoura: entra, avança a cada corte e recua */}
        <motion.g
          animate={reduce ? undefined : { x: [40, 0, 0, -8, -8, -16, -16, 40], opacity: [0, 1, 1, 1, 1, 1, 1, 0] }}
          transition={{ ...loop, times: [0, 0.1, 0.24, 0.3, 0.44, 0.5, 0.75, 0.95] }}
        >
          <g transform={`rotate(-20 ${PX} ${PY})`}>
            {/* Lâmina superior + haste + argola */}
            <g ref={topRef}>
              <path d="M330 116 L 272 118 Q 268 120 272 121 L 332 122 C 330 119, 330 118, 330 116 Z" fill="url(#cut-metal)" />
              <path d="M334 117 C 346 110, 352 102, 360 98" stroke="url(#cut-metal)" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="371" cy="92" rx="12" ry="8.5" stroke="url(#cut-metal)" strokeWidth="4" />
            </g>
            {/* Lâmina inferior + haste + argola com apoio do dedo */}
            <g ref={botRef}>
              <path d="M330 124 L 272 122 Q 268 120 272 119 L 332 118 C 330 121, 330 122, 330 124 Z" fill="url(#cut-metal)" />
              <path d="M334 123 C 346 130, 352 138, 360 142" stroke="url(#cut-metal)" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="371" cy="148" rx="12" ry="8.5" stroke="url(#cut-metal)" strokeWidth="4" />
              <path d="M378 156 C 384 164, 388 168, 394 166" stroke="url(#cut-metal)" strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* Parafuso central */}
            <circle cx={PX} cy={PY} r="4.5" fill="var(--gold)" stroke="var(--background)" strokeWidth="1.2" />
            <path d={`M${PX - 2.5} ${PY} L ${PX + 2.5} ${PY}`} stroke="var(--background)" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
