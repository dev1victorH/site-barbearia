import type { MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { ADDRESS, BOOKING_URL, PHONE_DISPLAY, WHATSAPP_URL } from "@/data/services";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/historia";
import { OpeningHours } from "./OpeningHours";
import { openExternal } from "@/lib/open-external";
import { YearsSeal } from "./YearsSeal";
import { DevSignature } from "./DevSignature";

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
      <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 justify-items-center gap-12 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
          <nav aria-label="Rodapé" className="sm:justify-self-start">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 text-center sm:flex sm:flex-col sm:items-start sm:text-left">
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
          {/* só o selo no centro (a logo já está no topo do site): rodapé mais limpo */}
          <div className="order-first flex flex-col items-center sm:order-none">
            {/* o selo leva para a página da história; o aviso só aparece no hover/foco */}
            <Link
              to="/historia"
              aria-label="Mais de 25 anos no mercado: conheça a nossa história"
              className="group relative block rounded-full outline-offset-4"
            >
              <YearsSeal className="w-40 text-[19px] transition-transform duration-500 group-hover:scale-105" />
              <span className="label-caps pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-brand-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                Nossa história →
              </span>
            </Link>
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
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => openExternal(e, INSTAGRAM_URL)}
              aria-label={`Instagram: @${INSTAGRAM_HANDLE}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-brand/50 px-4 py-2 text-sm text-brand-soft transition-colors hover:border-brand-soft hover:bg-brand/10"
            >
              <Instagram className="h-4 w-4" /> @{INSTAGRAM_HANDLE}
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
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Barbearia Paulo e Sonely</span>
          <DevSignature />
        </div>
      </div>
    </footer>
  );
}
