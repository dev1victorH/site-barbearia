import { useEffect, useState } from "react";
import { OPENING_HOURS } from "@/data/services";
import { cn } from "@/lib/utils";

/** Dia da semana em Três Rios (0 = domingo), independente do fuso do visitante. */
function todayInBrazil(): number {
  const name = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "America/Sao_Paulo",
  }).format(new Date());
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(name);
}

/**
 * Tabela de horários. A linha de hoje é destacada só no navegador (depois da
 * hidratação), para o HTML do servidor não depender da data.
 */
export function OpeningHours({ className }: { className?: string }) {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(todayInBrazil()), []);

  return (
    <dl className={cn("grid grid-cols-[auto_auto] gap-x-6 gap-y-1 text-sm", className)}>
      {OPENING_HOURS.map((row) => {
        const isToday = today !== null && row.days.includes(today);
        return (
          <div key={row.label} className="contents">
            <dt className={isToday ? "text-brand" : "text-muted-foreground"}>
              {row.label}
              {isToday && <span className="sr-only"> (hoje)</span>}
            </dt>
            <dd className={cn("price-num text-right", isToday && "text-brand")}>{row.hours}</dd>
          </div>
        );
      })}
    </dl>
  );
}
