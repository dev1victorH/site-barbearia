import { createContext, useContext, useState, type ReactNode } from "react";
import type { CategoryId } from "@/data/services";
import { professionals } from "@/data/services";

interface ServicesState {
  proId: string;
  category: CategoryId | "todos";
  openPro: (id: string) => void;
  setCategory: (c: CategoryId | "todos") => void;
}

const ServicesContext = createContext<ServicesState | null>(null);

export function ServicesProvider({ children }: { children: ReactNode }) {
  const [proId, setProId] = useState(professionals[0]!.id);
  const [category, setCategory] = useState<CategoryId | "todos">("todos");

  const scrollToServices = () => {
    document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" });
  };

  const openPro = (id: string) => {
    setProId(id);
    scrollToServices();
  };

  const setCategoryAndScroll = (c: CategoryId | "todos") => {
    setCategory(c);
    scrollToServices();
  };

  return (
    <ServicesContext.Provider
      value={{ proId, category, openPro, setCategory: setCategoryAndScroll }}
    >
      {children}
    </ServicesContext.Provider>
  );
}

export function useServices() {
  const ctx = useContext(ServicesContext);
  if (!ctx) throw new Error("useServices fora do ServicesProvider");
  return ctx;
}
