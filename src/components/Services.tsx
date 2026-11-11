import { AnimatePresence, motion } from "framer-motion";
import { AnimatedButton } from "./AnimatedButton";
import { BOOKING_URL, categories, professionals } from "@/data/services";
import { useServices } from "./services-context";
import { cn } from "@/lib/utils";
import { RevealLines } from "./RevealLines";

export function Services() {
  const { proId, category, openPro, setCategory } = useServices();
  const active = professionals.find((p) => p.id === proId)!;
  const filtered =
    category === "todos" ? active.services : active.services.filter((s) => s.categoria === category);

  return (
    <section id="servicos" className="bg-paper py-24 text-paper-foreground sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <span className="label-caps block text-center text-brand-deep">Serviços e preços</span>
        <RevealLines
          lines={["Escolha seu serviço"]}
          className="mt-4 text-center font-display text-4xl sm:text-5xl"
        />

        {/* Abas por profissional */}
        <div
          role="tablist"
          className="mt-12 grid grid-cols-2 gap-2 rounded-xl border border-paper-foreground/15 p-1.5 sm:grid-cols-4"
        >
          {professionals.map((p) => {
            const selected = p.id === proId;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={selected}
                onClick={() => openPro(p.id)}
                className="relative rounded-lg px-3 py-4 text-center"
              >
                {selected && (
                  <motion.span
                    layoutId="tab-indicator"
                    className="absolute inset-0 rounded-lg bg-primary/15 ring-1 ring-primary/50"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={cn(
                    "relative block font-display text-xl sm:text-2xl",
                    selected ? "text-brand-deep" : "text-paper-foreground",
                  )}
                >
                  {p.name}
                </span>
                <span className="relative mt-0.5 hidden text-xs text-paper-foreground/60 sm:block">
                  {p.role}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtro por categoria */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((c) => {
            const selected = c.id === category;
            return (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs transition-colors",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-paper-foreground/20 text-paper-foreground/70 hover:border-brand-deep hover:text-brand-deep",
                )}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Lista de serviços */}
        <div className="mt-8">
          {active.notice && (
            <p className="mb-5 rounded-lg border border-brand-deep/40 bg-brand-deep/10 px-4 py-2.5 text-sm text-brand-deep">
              {active.notice}
            </p>
          )}
          <AnimatePresence mode="wait">
            <motion.ul
              key={`${active.id}-${category}`}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              variants={{ show: { transition: { staggerChildren: 0.03 } } }}
            >
              {filtered.map((s) => (
                <motion.li
                  key={s.name}
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 rounded-lg border-b border-paper-foreground/10 px-2 py-3 transition-colors last:border-0 hover:bg-paper-foreground/5 sm:flex"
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
                    className="hidden flex-1 border-b border-dotted border-paper-foreground/25 sm:block"
                  />
                  {/* No celular o preço fica logo abaixo do nome e o botão sempre à direita */}
                  <span className="price-num col-start-1 row-start-2 shrink-0 whitespace-nowrap font-medium text-brand-deep">
                    {s.price}
                  </span>
                  {/* Com mouse o botão aparece no hover ou no foco do teclado; no toque fica sempre visível */}
                  <span className="col-start-2 row-span-2 row-start-1 shrink-0 sm:transition-opacity sm:[@media(hover:hover)]:opacity-0 sm:[@media(hover:hover)]:group-focus-within:opacity-100 sm:[@media(hover:hover)]:group-hover:opacity-100">
                    <AnimatedButton
                      href={BOOKING_URL}
                      size="sm"
                      variant="outline"
                      className="border-brand-deep/50 text-brand-deep hover:border-brand-deep hover:text-brand-deep"
                      ariaLabel={`Agendar ${s.name} com ${active.name}`}
                    >
                      Agendar →
                    </AnimatedButton>
                  </span>
                </motion.li>
              ))}
              {filtered.length === 0 && (
                <li className="py-8 text-center text-sm text-paper-foreground/60">
                  {active.services.length === 0
                    ? `A lista de serviços de ${active.name} chega em breve. Enquanto isso, fale com a gente pelo WhatsApp.`
                    : `Nenhum serviço nesta categoria para ${active.name}.`}
                </li>
              )}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
