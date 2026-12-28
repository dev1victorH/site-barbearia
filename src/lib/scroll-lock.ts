type SmoothInstance = {
  stop: () => void;
  start: () => void;
} | null;

let smooth: SmoothInstance = null;
let locked = false;

/** Registra o Lenis para que cortina, menu e foto ampliada travem a rolagem. */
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
