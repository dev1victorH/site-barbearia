import { useId } from "react";
import { cn } from "@/lib/utils";

/** Selo dourado "Mais de 25 anos no mercado": texto em anel girando devagar e o
 *  número fixo no centro. O giro respeita prefers-reduced-motion (ver styles.css). */
export function YearsSeal({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const ring = `seal-ring-${id}`;
  return (
    <div
      role="img"
      aria-label="Mais de 25 anos no mercado"
      data-pause-offscreen
      className={cn("relative aspect-square text-brand", className)}
    >
      <svg viewBox="0 0 200 200" className="seal-spin absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id={ring} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeOpacity=".55" />
        <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <text
          fill="currentColor"
          fontSize="13.5"
          style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
        >
          <textPath href={`#${ring}`} textLength="462" lengthAdjust="spacing">
            MAIS DE 25 ANOS NO MERCADO · TRADIÇÃO EM FAMÍLIA ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden>
        <span className="font-display text-[2.6em] leading-none text-brand-soft">
          25<sup className="text-[0.5em] text-brand">+</sup>
        </span>
        <span className="label-caps mt-1 text-[0.55em] text-muted-foreground">anos</span>
      </div>
    </div>
  );
}
