import type { MouseEvent } from "react";
import { ADDRESS, BOOKING_URL, PHONE_DISPLAY, WHATSAPP_URL } from "@/data/services";
import { OpeningHours } from "./OpeningHours";
import { openExternal } from "@/lib/open-external";
import { BrandLogo } from "./BrandLogo";
import { YearsSeal } from "./YearsSeal";

const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Barbeiros", href: "#barbeiros" },
  { label: "Galeria", href: "#galeria" },
  { label: "Nossa história", href: "/historia" },
  { label: "Como chegar", href: "#como-chegar" },
  { label: "Agendar", href: BOOKING_URL, external: true },
  { label: "WhatsApp", href: WHATSAPP_URL, external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 justify-items-center gap-12 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
          <nav aria-label="Rodapé" className="sm:justify-self-start">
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
          {/* logo e selo centralizados, um acima do outro, do mesmo tamanho */}
          <div className="flex flex-col items-center gap-12">
            <BrandLogo className="h-32" lazy />
            <YearsSeal className="w-32 text-[16px]" />
          </div>
          <div className="text-center sm:justify-self-end sm:text-right">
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
    </footer>
  );
}
