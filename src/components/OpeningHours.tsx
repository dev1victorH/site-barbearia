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
export function OpeningHours({ className, compact }: { className?: string; compact?: boolean }) {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(todayInBrazil()), []);

  return (
    <dl className={cn("grid grid-cols-[auto_auto] gap-x-6 gap-y-1", className)}>
      {OPENING_HOURS.map((row) => {
        const isToday = today !== null && row.days.includes(today);
        return (
          <div key={row.label} className="contents">
            <dt
              className={cn(isToday ? "text-brand" : "text-muted-foreground", compact && "text-sm")}
            >
              {row.label}
              {isToday && <span className="sr-only"> (hoje)</span>}
            </dt>
            <dd
              className={cn(
                "price-num text-right",
                isToday && "text-brand",
                compact ? "text-sm" : "text-lg",
              )}
            >
              {row.hours}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
