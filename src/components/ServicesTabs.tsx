import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedButton } from "./AnimatedButton";
import { BOOKING_URL, professionals } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServicesTabs() {
  const [activeId, setActiveId] = useState(professionals[0]!.id);
  const active = professionals.find((p) => p.id === activeId)!;

  return (
    <div>
      <div role="tablist" className="mt-10 grid grid-cols-3 gap-2 rounded-xl border border-border p-1.5">
        {professionals.map((p) => {
          const selected = p.id === activeId;
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(p.id)}
              className="relative rounded-lg px-3 py-4 text-center"
            >
              {selected && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute inset-0 rounded-lg border border-gold/60 bg-gold/10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span
                className={cn(
                  "relative block font-display text-xl sm:text-2xl",
                  selected ? "text-gold" : "text-foreground",
                )}
              >
                {p.name}
              </span>
              <span className="relative mt-0.5 hidden text-xs text-muted-foreground sm:block">{p.role}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-6 rounded-xl border border-border bg-card/70 p-4 backdrop-blur-sm sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            variants={{ show: { transition: { staggerChildren: 0.04 } } }}
          >
            {active.notice && (
              <p className="mb-5 rounded-lg border border-gold/40 bg-gold/10 px-4 py-2.5 text-sm text-gold-soft">
                {active.notice}
              </p>
            )}
            <ul>
              {active.services.map((s) => (
                <motion.li
                  key={s.name}
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border/50 py-3 last:border-0 sm:flex-nowrap"
                >
                  <span className="min-w-0 text-foreground">{s.name}</span>
                  <span aria-hidden="true" className="hidden flex-1 border-b border-dotted border-gold/40 sm:block" />
                  <span className="ml-auto shrink-0 whitespace-nowrap font-medium text-gold sm:ml-0">{s.price}</span>
                  <AnimatedButton href={BOOKING_URL} size="sm" variant="outline" ariaLabel={`Agendar ${s.name} com ${active.name}`}>
                    Agendar
                  </AnimatedButton>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
