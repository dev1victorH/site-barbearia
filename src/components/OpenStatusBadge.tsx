import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "@/lib/open-status";
import { cn } from "@/lib/utils";

/**
 * "Aberto agora · até 19h". Calculado só no navegador, para o HTML do servidor não
 * depender da hora; a altura já fica reservada, então nada pula quando o texto entra.
 */
export function OpenStatusBadge({ className }: { className?: string }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);
  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className={cn("flex h-5 items-center gap-2 text-sm text-foreground/85", className)}>
      {status && (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "h-2 w-2 rounded-full",
              status.kind === "open" ? "bg-emerald-400" : "bg-foreground/45",
            )}
          />
          {status.text}
        </>
      )}
    </p>
  );
}
