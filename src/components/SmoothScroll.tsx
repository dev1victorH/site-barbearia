import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerSmoothScroll } from "@/lib/scroll-lock";

gsap.registerPlugin(ScrollTrigger);
// No celular a barra de endereço some/aparece ao rolar e muda a altura da janela;
// sem isto, todas as animações recalculam as posições e a rolagem dá trancos.
ScrollTrigger.config({ ignoreMobileResize: true });

/** Rolagem suave com Lenis, sincronizada com o ScrollTrigger do GSAP. */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.12 });
    lenisRef.current = lenis;
    registerSmoothScroll(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onHashClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")?.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -16, duration: 1.2 });
    };
    document.addEventListener("click", onHashClick);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      document.removeEventListener("click", onHashClick);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(raf);
      registerSmoothScroll(null);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return null;
}
