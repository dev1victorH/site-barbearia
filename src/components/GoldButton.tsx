import { useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GoldButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  size?: "md" | "lg";
  pulse?: boolean;
  className?: string;
  ariaLabel?: string;
}

/** Link-botão com elevação, brilho dourado deslizante, escala 1.05 e ripple. */
export function GoldButton({
  href,
  children,
  variant = "solid",
  size = "md",
  pulse = false,
  className,
  ariaLabel,
}: GoldButtonProps) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 600);
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        "btn-shine inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-wide hover:shadow-lg",
        variant === "solid"
          ? "bg-primary text-primary-foreground"
          : "border border-gold text-gold hover:bg-gold/10",
        size === "lg" ? "px-8 py-4 text-base" : "px-5 py-2.5 text-sm",
        pulse && "animate-pulse-gold",
        className,
      )}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute h-2 w-2 animate-ping rounded-full bg-foreground/50"
          style={{ left: r.x - 4, top: r.y - 4 }}
        />
      ))}
    </a>
  );
}
