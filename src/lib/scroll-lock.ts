type SmoothInstance = {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | HTMLElement, options?: Record<string, unknown>) => void;
} | null;

let smooth: SmoothInstance = null;
let locked = false;

/** Registra o Lenis para que a cortina de entrada trave a rolagem e os links internos rolem suave. */
export function registerSmoothScroll(instance: SmoothInstance) {
  smooth = instance;
}

export function lockScroll() {
  if (locked) return;
  locked = true;
  smooth?.stop();
  document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  if (!locked) return;
  locked = false;
  smooth?.start();
  document.documentElement.style.overflow = "";
}

/** Rolagem suave até uma seção por id, usando o Lenis quando existir. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (smooth) {
    smooth.scrollTo(el, { offset: -16, duration: 1.2 });
    return;
  }
  el.scrollIntoView({ behavior: "smooth" });
}
