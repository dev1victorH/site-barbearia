import { OPENING_HOURS } from "@/data/services";

export type OpenStatus = { kind: "open" | "closed" | "holiday"; text: string };

/** Feriados nacionais de data fixa (mês-dia). */
const FIXED_HOLIDAYS = [
  "01-01",
  "04-21",
  "05-01",
  "09-07",
  "10-12",
  "11-02",
  "11-15",
  "11-20",
  "12-25",
];
/** Sexta-feira Santa muda todo ano. */
const GOOD_FRIDAYS = ["2027-03-26", "2028-04-14", "2029-03-30", "2030-04-19"];

const DAY_LABELS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

/** Três Rios fica em UTC-3 o ano todo (o Brasil não tem mais horário de verão). */
const BRAZIL_OFFSET_MS = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

/** "09:00" → "9h"; "09:30" → "9h30" */
const label = (hhmm: string) => {
  const [h, m] = hhmm.split(":");
  return `${Number(h)}h${m === "00" ? "" : m}`;
};

const isHoliday = (iso: string) =>
  FIXED_HOLIDAYS.includes(iso.slice(5)) || GOOD_FRIDAYS.includes(iso);

/**
 * Situação da barbearia agora, pelo horário de OPENING_HOURS.
 * Em feriado o site não sabe se a casa abre, então não afirma nem "aberto" nem "fechado".
 */
export function getOpenStatus(now: Date): OpenStatus {
  // Desloca o relógio para ler a data e a hora de Três Rios com os métodos UTC.
  const local = new Date(now.getTime() - BRAZIL_OFFSET_MS);
  const dayAt = (offset: number) => {
    const d = new Date(local.getTime() + offset * DAY_MS);
    const weekday = d.getUTCDay();
    return {
      weekday,
      holiday: isHoliday(d.toISOString().slice(0, 10)),
      row: OPENING_HOURS.find((r) => r.days.includes(weekday)),
    };
  };

  const today = dayAt(0);
  if (today.holiday) return { kind: "holiday", text: "Feriado: confirme o horário no WhatsApp" };

  const time = local.getUTCHours() * 60 + local.getUTCMinutes();
  const { opens, closes } = today.row ?? {};
  if (opens && closes) {
    if (time < minutes(opens)) return { kind: "closed", text: `Fechado · abre às ${label(opens)}` };
    if (time < minutes(closes))
      return { kind: "open", text: `Aberto agora · até ${label(closes)}` };
  }

  for (let i = 1; i <= 7; i++) {
    const next = dayAt(i);
    if (!next.row?.opens) continue;
    if (next.holiday) break;
    const when = i === 1 ? "amanhã" : DAY_LABELS[next.weekday];
    return { kind: "closed", text: `Fechado · abre ${when} às ${label(next.row.opens)}` };
  }
  return { kind: "closed", text: "Fechado agora" };
}
