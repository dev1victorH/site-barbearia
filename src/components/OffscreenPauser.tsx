import { useEffect } from "react";

/**
 * Pausa as animações contínuas (logo girando, tesouras, pulso dos botões) de todo
 * elemento marcado com data-pause-offscreen enquanto ele está fora da tela.
 * Economiza processamento e bateria, principalmente em celulares modestos.
 */
export function OffscreenPauser() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
        }
      },
      { rootMargin: "80px" },
    );
    document.querySelectorAll("[data-pause-offscreen]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
