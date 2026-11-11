import { useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { openExternal } from "@/lib/open-external";

interface AnimatedButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
  className?: string;
  ariaLabel?: string;
}

/** Link-botão: elevação, sombra dourada, escala, brilho diagonal, ripple e pulso opcional. */
export function AnimatedButton({
  href,
  children,
  variant = "solid",
  size = "md",
  pulse = false,
  className,
  ariaLabel,
}: AnimatedButtonProps) {
  const reduce = useReducedMotion();
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const external = href.startsWith("http");
  // Efeito magnético (desktop): o botão segue levemente o cursor.
  const mx = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.25);
    my.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 650);
    if (external) openExternal(e, href);
  };

  return (
    <span className="relative inline-flex" data-pause-offscreen>
      {/* Pulso em CSS: roda fora da thread principal, pausa fora da tela e a regra
          global de prefers-reduced-motion o desliga (sem depender do JavaScript). */}
      {pulse && (
        <span
          aria-hidden="true"
          className="cta-pulse pointer-events-none absolute inset-0 rounded-lg border-2 border-brand"
        />
      )}
      <motion.a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={onClick}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ x: mx, y: my }}
        aria-label={ariaLabel}
        whileHover={reduce ? {} : { scale: 1.04, boxShadow: "0 10px 28px -8px var(--brand)" }}
        whileTap={reduce ? {} : { scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        className={cn(
          "btn-shine relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg font-medium tracking-wide",
          variant === "solid"
            ? "bg-primary text-primary-foreground hover:bg-brand-soft"
            : "border border-brand/70 bg-background/60 text-brand-soft backdrop-blur-[2px] hover:border-brand-soft hover:text-brand-soft",
          size === "lg" && "px-8 py-4 text-base",
          size === "md" && "px-5 py-2.5 text-sm",
          size === "sm" && "px-3 py-1.5 text-xs",
          className,
        )}
      >
        {children}
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="pointer-events-none absolute h-4 w-4 rounded-full bg-foreground/40"
            style={{ left: r.x - 8, top: r.y - 8 }}
            initial={{ scale: 0, opacity: 0.7 }}
            animate={{ scale: 14, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </motion.a>
    </span>
  );
}
