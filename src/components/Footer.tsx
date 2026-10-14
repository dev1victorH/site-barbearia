import { BOOKING_URL, PHONE_DISPLAY, WHATSAPP_URL } from "@/data/services";
import { Wordmark } from "./Wordmark";

const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Barbeiros", href: "#barbeiros" },
  { label: "Agendar", href: BOOKING_URL, external: true },
  { label: "WhatsApp", href: WHATSAPP_URL, external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-between">
          <nav aria-label="Rodapé">
            <ul className="flex flex-col items-center gap-3 sm:items-start">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="text-center sm:text-right">
            <span className="label-caps text-muted-foreground">Contato</span>
            <p className="mt-2 text-lg font-medium text-gold">{PHONE_DISPLAY}</p>
          </div>
        </div>
      </div>
      <div className="overflow-hidden border-t border-border px-6 pb-6 pt-10 text-center">
        <Wordmark className="text-4xl text-foreground/25 sm:text-6xl" />
      </div>
    </footer>
  );
}
