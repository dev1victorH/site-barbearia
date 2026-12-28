import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { AnimatedButton } from "./AnimatedButton";
import {
  BOOKING_URL,
  CARD_FEE_NOTICE,
  categories,
  professionals,
  whatsappServiceUrl,
  type CategoryId,
} from "@/data/services";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { RevealLines } from "./RevealLines";

/** Quantos serviços aparecem antes do "Ver todos" (no celular a lista é mais curta). */
const SHORT_LIST = 6;
const SHORT_LIST_MOBILE = 4;

export function Services() {
  const [proId, setProId] = useState(professionals[0]!.id);
  const [category, setCategory] = useState<CategoryId | "todos">("todos");
  const active = professionals.find((p) => p.id === proId)!;
  const filtered =
    category === "todos"
      ? active.services
      : active.services.filter((s) => s.categoria === category);
  // Só os filtros que têm algum serviço deste barbeiro
  const filters = categories.filter(
    (c) => c.id === "todos" || active.services.some((s) => s.categoria === c.id),
  );
  // Lista curta por padrão (a da Sol tem 16 itens); "Ver todos" vale só para o barbeiro e filtro atuais.
  const listKey = `${active.id}-${category}`;
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const expanded = expandedKey === listKey;
  const selectPro = (id: string) => {
    setProId(id);
    // O filtro escolhido pode não existir para o novo barbeiro: volta para "Todos".
    const services = professionals.find((p) => p.id === id)?.services ?? [];
    setCategory((c) => (services.some((s) => s.categoria === c) ? c : "todos"));
  };
  const visible = expanded ? filtered : filtered.slice(0, SHORT_LIST);

  return (
    <section id="servicos" className="pb-10 pt-4 text-foreground sm:pb-14 sm:pt-6">
      <div className="mx-auto max-w-4xl px-6">
        <span className="label-caps block text-center text-brand-deep">
          Barbeiros, serviços e preços
        </span>
        <RevealLines
          lines={["Escolha seu barbeiro"]}
          className="mt-4 text-center font-display text-4xl sm:text-5xl"
        />

        {/* Retratos reais da equipe: tocar no rosto mostra os serviços e preços de quem foi escolhido */}
        <div
          id="barbeiros"
          role="tablist"
          aria-label="Barbeiros"
          className="mt-10 grid scroll-mt-28 grid-cols-4 gap-2.5 sm:mt-12 sm:gap-5"
        >
          {professionals.map((p) => {
            const selected = p.id === proId;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={selected}
                aria-controls="lista-servicos"
                onClick={() => selectPro(p.id)}
                className="group text-center"
              >
                <span
                  className={cn(
                    "relative block aspect-[3/4] overflow-hidden rounded-lg ring-offset-2 ring-offset-background transition-[box-shadow,opacity,filter] duration-300",
                    selected
                      ? "ring-2 ring-brand-deep"
                      : "opacity-85 grayscale-[45%] group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0",
                  )}
                >
                  <img
                    src={`/images/barbeiro-${p.id}-480.webp`}
                    alt=""
                    width={480}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span
                  className={cn(
                    "mt-2 block font-display text-lg leading-tight sm:mt-3 sm:text-2xl",
                    selected ? "text-brand-deep" : "text-foreground",
                  )}
                >
                  {p.name}
                </span>
                <span className="mt-0.5 hidden text-xs text-foreground/60 sm:block">{p.role}</span>
              </button>
            );
          })}
        </div>

        {/* Especialidade de quem está escolhido */}
        <AnimatePresence mode="wait">
          <m.p
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2 }}
            className="mt-6 text-center text-foreground/75"
          >
            <span className="font-medium text-foreground">{active.name}</span> ·{" "}
            {active.specialties}
          </m.p>
        </AnimatePresence>

        {/* Filtro por categoria: no celular, uma linha só que desliza para o lado */}
        <div className="-mx-6 mt-5 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:mt-6 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
          {filters.map((c) => {
            const selected = c.id === category;
            return (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2.5 text-xs sm:py-1.5 transition-colors",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-foreground/20 text-foreground/70 hover:border-brand-deep hover:text-brand-deep",
                )}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Lista de serviços */}
        <div id="lista-servicos" role="tabpanel" className="mt-5 sm:mt-8">
          <p className="mb-5 rounded-lg border border-brand-deep/40 bg-brand-deep/10 px-4 py-2.5 text-sm text-brand-deep">
            {CARD_FEE_NOTICE}
          </p>
          <AnimatePresence mode="wait">
            <m.ul
              key={listKey}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              variants={{ show: { transition: { staggerChildren: 0.03 } } }}
            >
              {visible.map((s, i) => (
                <m.li
                  key={s.name}
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                  className={cn(
                    "group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 rounded-lg border-b border-foreground/10 px-2 py-3 transition-colors last:border-0 hover:bg-foreground/5 sm:flex",
                    !expanded && i >= SHORT_LIST_MOBILE && "max-sm:hidden",
                  )}
                >
                  <span className="min-w-0">
                    {s.name}
                    {s.categoria === "combos" && (
                      <span className="ml-2 inline-block rounded-full border border-brand-deep/60 px-2 py-0.5 align-middle text-[0.625rem] uppercase tracking-wider text-brand-deep">
                        Combo
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden flex-1 border-b border-dotted border-foreground/25 sm:block"
                  />
                  {/* No celular o preço fica logo abaixo do nome e só o WhatsApp à direita: a barra fixa
                      já tem o "Agendar", e os dois juntos cobriam o preço em telas de 320px */}
                  <span className="price-num col-start-1 row-start-2 font-medium sm:shrink-0 sm:whitespace-nowrap text-brand-deep">
                    {s.price}
                  </span>
                  {/* Com mouse o botão aparece no hover ou no foco do teclado; no toque fica sempre visível */}
                  <span className="col-start-2 row-span-2 row-start-1 flex shrink-0 items-center gap-2 sm:transition-opacity sm:[@media(hover:hover)]:opacity-0 sm:[@media(hover:hover)]:group-focus-within:opacity-100 sm:[@media(hover:hover)]:group-hover:opacity-100">
                    <AnimatedButton
                      href={BOOKING_URL}
                      size="sm"
                      variant="outline"
                      className="border-brand-deep/50 bg-background/60 text-brand-deep max-sm:hidden hover:border-brand-deep hover:text-brand-deep"
                      ariaLabel={`Agendar ${s.name} com ${active.name}`}
                    >
                      Agendar →
                    </AnimatedButton>
                    <AnimatedButton
                      href={whatsappServiceUrl(s.name, active.name)}
                      size="sm"
                      variant="outline"
                      className="h-11 w-11 border-brand-deep/50 bg-background/60 px-0 text-brand-deep hover:border-brand-deep hover:text-brand-deep sm:h-[30px] sm:w-[30px]"
                      ariaLabel={`Pedir ${s.name} com ${active.name} pelo WhatsApp`}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                    </AnimatedButton>
                  </span>
                </m.li>
              ))}
              {filtered.length === 0 && (
                <li className="py-8 text-center text-sm text-foreground/60">
                  {`A lista de serviços de ${active.name} chega em breve. Enquanto isso, fale com a gente pelo WhatsApp.`}
                </li>
              )}
            </m.ul>
          </AnimatePresence>
          {filtered.length > SHORT_LIST_MOBILE && (
            <div
              className={cn(
                "mt-5 text-center sm:mt-6",
                filtered.length <= SHORT_LIST && "sm:hidden",
              )}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="lista-servicos"
                onClick={() => setExpandedKey(expanded ? null : listKey)}
                className="rounded-full border border-brand-deep/50 px-5 py-2.5 text-sm font-medium sm:py-2 text-brand-deep transition-colors hover:border-brand-deep hover:bg-brand-deep/10"
              >
                {expanded ? "Ver menos" : `Ver todos os serviços (${filtered.length})`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
