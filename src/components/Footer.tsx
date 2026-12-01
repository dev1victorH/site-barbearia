import type { MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { BOOKING_URL, WHATSAPP_URL } from "@/data/services";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/historia";
import { OpeningHours } from "./OpeningHours";
import { openExternal } from "@/lib/open-external";
import { YearsSeal } from "./YearsSeal";
import { DevSignature } from "./DevSignature";

const links = [
  { label: "Barbeiros e preços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Nossa história", href: "/historia" },
  { label: "Como chegar", href: "#como-chegar" },
  { label: "Agendar", href: BOOKING_URL, external: true },
  { label: "WhatsApp", href: WHATSAPP_URL, external: true },
];

/**
 * Rodapé enxuto: endereço, telefone e botões de agendar/WhatsApp já estão em
 * "Como chegar", logo acima, então aqui ficam só o selo, o Instagram e o horário.
 * Os links de navegação aparecem só do tablet para cima (no celular o menu do topo já tem).
 */
export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 justify-items-center gap-10 sm:gap-12 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
          <nav aria-label="Rodapé" className="hidden sm:block sm:justify-self-start">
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
              <YearsSeal className="w-28 text-[14px] sm:w-40 sm:text-[19px] transition-transform duration-500 group-hover:scale-105" />
              <span className="label-caps pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-brand-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                Nossa história →
              </span>
            </Link>
          </div>
          <div className="text-center sm:justify-self-end sm:text-right">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => openExternal(e, INSTAGRAM_URL)}
              aria-label={`Instagram: @${INSTAGRAM_HANDLE}`}
              className="inline-flex items-center gap-2 rounded-full border border-brand/50 px-4 py-2 text-sm text-brand-soft transition-colors hover:border-brand-soft hover:bg-brand/10"
            >
              <Instagram className="h-4 w-4" /> @{INSTAGRAM_HANDLE}
            </a>
            <span className="label-caps mt-6 block text-muted-foreground">Horário</span>
            <OpeningHours compact className="mx-auto mt-2 w-max sm:ml-auto sm:mr-0" />
          </div>
        </div>
        <div className="mt-12 flex flex-col sm:mt-14 items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Barbearia Paulo e Sonely</span>
          <DevSignature />
        </div>
      </div>
    </footer>
  );
}
