import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/** Cursor dourado no desktop: cresce sobre links e mostra "Ver" sobre imagens. */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [mode, setMode] = useState<"" | "link" | "ver">("");

  useEffect(() => {
    const ok =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");
    return () => document.documentElement.classList.remove("has-cursor");
  }, []);

  useEffect(() => {
    if (!on || !ref.current) return;
    const el = ref.current;
    const x = gsap.quickTo(el, "x", { duration: 0.25, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = e.target as HTMLElement | null;
      if (t?.closest?.('[data-cursor="ver"]') || t?.tagName === "IMG") setMode("ver");
      else if (t?.closest?.("a,button,[role=tab]")) setMode("link");
      else setMode("");
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 });
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, [on]);

  if (!on) return null;
  const scale = mode === "ver" ? 2.6 : mode === "link" ? 1.7 : 1;

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[200]">
      <div
        className="-ml-3 -mt-3 flex h-6 w-6 items-center justify-center rounded-full border border-brand transition-[transform,background-color] duration-300"
        style={{
          transform: `scale(${scale})`,
          backgroundColor: mode === "ver" ? "var(--brand)" : "transparent",
        }}
      >
        <span
          className="text-[5px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity duration-200"
          style={{ opacity: mode === "ver" ? 1 : 0 }}
        >
          Ver
        </span>
      </div>
    </div>
  );
}
