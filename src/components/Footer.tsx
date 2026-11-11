import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { MouseEvent } from "react";
import { ADDRESS, BOOKING_URL, PHONE_DISPLAY, WHATSAPP_URL } from "@/data/services";
import { OpeningHours } from "./OpeningHours";
import { openExternal } from "@/lib/open-external";
import { BrandLogo } from "./BrandLogo";
import { Wordmark } from "./Wordmark";

gsap.registerPlugin(ScrollTrigger);

const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Barbeiros", href: "#barbeiros" },
  { label: "Galeria", href: "#galeria" },
  { label: "Como chegar", href: "#como-chegar" },
  { label: "Agendar", href: BOOKING_URL, external: true },
  { label: "WhatsApp", href: WHATSAPP_URL, external: true },
];

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-footer-mark]",
        { yPercent: 40 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-between">
          <nav aria-label="Rodapé">
            <ul className="flex flex-col items-center gap-3 sm:items-start">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.external
                      ? {
                          target: "_blank",
                          rel: "noopener noreferrer",
                          onClick: (e: MouseEvent<HTMLAnchorElement>) => openExternal(e, l.href),
                        }
                      : {})}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <BrandLogo className="h-28" lazy />
          <div className="text-center sm:text-right">
            <span className="label-caps text-muted-foreground">Contato</span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => openExternal(e, WHATSAPP_URL)}
              className="mt-2 block text-lg font-medium text-brand hover:text-brand-soft"
              aria-label={`Falar no WhatsApp: ${PHONE_DISPLAY}`}
            >
              {PHONE_DISPLAY}
            </a>
            <span className="label-caps mt-6 block text-muted-foreground">Horário</span>
            <OpeningHours compact className="mx-auto mt-2 w-max sm:ml-auto sm:mr-0" />
            <span className="label-caps mt-6 block text-muted-foreground">Endereço</span>
            <address className="mt-2 text-sm not-italic text-muted-foreground">
              {ADDRESS.street}
              <br />
              {ADDRESS.complement} · {ADDRESS.district}
              <br />
              {ADDRESS.city} ({ADDRESS.state})
            </address>
          </div>
        </div>
      </div>
      {/* Wordmark gigante, cortado pela borda inferior */}
      <div className="h-[6.4vw] overflow-hidden">
        <div data-footer-mark className="will-change-transform">
          <Wordmark className="footer-mark block whitespace-nowrap text-center text-[9.2vw] leading-[0.9]" />
        </div>
      </div>
    </footer>
  );
}
