import { describe, expect, it } from "vitest";
import { getOpenStatus } from "@/lib/open-status";

const at = (local: string) => getOpenStatus(new Date(`${local}:00-03:00`)).text;

describe("getOpenStatus", () => {
  it("dia de semana: antes, durante e depois do expediente", () => {
    expect(at("2026-12-28T08:59")).toBe("Fechado · abre às 9h");
    expect(at("2026-12-28T09:00")).toBe("Aberto agora · até 19h");
    expect(at("2026-12-28T18:59")).toBe("Aberto agora · até 19h");
    expect(at("2026-12-28T19:00")).toBe("Fechado · abre amanhã às 9h");
  });
  it("à noite usa o dia de Três Rios, não o de UTC", () => {
    expect(at("2026-12-28T22:30")).toBe("Fechado · abre amanhã às 9h");
  });
  it("fim de semana", () => {
    expect(at("2027-01-09T16:00")).toBe("Aberto agora · até 17h");
    expect(at("2027-01-09T17:00")).toBe("Fechado · abre segunda às 9h");
    expect(at("2027-01-10T12:00")).toBe("Fechado · abre amanhã às 9h");
  });
  it("feriado: não afirma que está aberto nem promete abrir", () => {
    expect(at("2027-01-01T10:00")).toContain("Feriado");
    expect(at("2027-03-26T10:00")).toContain("Feriado");
    expect(at("2026-12-31T20:00")).toBe("Fechado agora");
  });
});
