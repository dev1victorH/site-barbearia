import { createContext, useContext, useState, type ReactNode } from "react";
import type { CategoryId } from "@/data/services";
import { professionals } from "@/data/services";

interface ServicesState {
  proId: string;
  category: CategoryId | "todos";
  selectPro: (id: string) => void;
  setCategory: (c: CategoryId | "todos") => void;
}

const ServicesContext = createContext<ServicesState | null>(null);

/** Barbeiro e categoria escolhidos na seção de serviços (a troca não rola a página). */
export function ServicesProvider({ children }: { children: ReactNode }) {
  const [proId, setProId] = useState(professionals[0]!.id);
  const [category, setCategory] = useState<CategoryId | "todos">("todos");

  const selectPro = (id: string) => {
    setProId(id);
    // O filtro escolhido pode não existir para o novo barbeiro: volta para "Todos".
    const services = professionals.find((p) => p.id === id)?.services ?? [];
    setCategory((c) => (services.some((s) => s.categoria === c) ? c : "todos"));
  };

  return (
    <ServicesContext.Provider value={{ proId, category, selectPro, setCategory }}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useServices() {
  const ctx = useContext(ServicesContext);
  if (!ctx) throw new Error("useServices fora do ServicesProvider");
  return ctx;
}
