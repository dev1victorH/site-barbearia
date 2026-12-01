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
