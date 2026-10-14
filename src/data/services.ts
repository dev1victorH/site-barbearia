export interface Service {
  name: string;
  price: string;
}

export interface Professional {
  id: string;
  name: string;
  role: string;
  notice?: string;
  services: Service[];
}

export const BOOKING_URL = "https://topsalao.com/app/index.html?id=30506";
export const WHATSAPP_URL =
  "https://wa.me/5524988214214?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20barbearia%20Paulo%20e%20Soneli.";
export const PHONE_DISPLAY = "+55 (24) 98821-4214";

export const professionals: Professional[] = [
  {
    id: "sol",
    name: "Sol",
    role: "Design de sobrancelhas & cortes",
    services: [
      { name: "Design comum", price: "R$ 30,00" },
      { name: "Design com henna", price: "R$ 40,00" },
      { name: "Design com tinta", price: "R$ 60,00" },
      { name: "Coloração de cílios", price: "R$ 60,00" },
      { name: "Design + brow lamination", price: "R$ 100,00" },
      { name: "Corte médio", price: "a partir de R$ 50,00" },
      { name: "Corte curto feminino (tradicional)", price: "R$ 40,00" },
      { name: "Corte longo", price: "a partir de R$ 60,00" },
      { name: "Buço", price: "R$ 25,00" },
      { name: "Corte curto + design", price: "R$ 80,00" },
      { name: "Corte social masculino", price: "R$ 40,00" },
      { name: "Coloração de cílios e sobrancelhas", price: "R$ 120,00" },
      { name: "Corte médio ou longo + sobrancelhas", price: "R$ 90,00" },
    ],
  },
  {
    id: "paulo",
    name: "Paulo",
    role: "Barbeiro",
    notice: "Valores sujeitos a taxa adicional no crédito ou débito.",
    services: [
      { name: "Corte social na tesoura", price: "R$ 40,00" },
      { name: "Corte disfarçado (degradê)", price: "R$ 40,00" },
      { name: "Corte navalhado", price: "R$ 45,00" },
      { name: "Corte + barba", price: "R$ 80,00" },
      { name: "Corte degradê + pigmentação", price: "R$ 50,00" },
      { name: "Acabamento", price: "R$ 20,00" },
      { name: "Sobrancelha masculina na gilete", price: "R$ 20,00" },
      { name: "Corte navalhado + barba", price: "R$ 85,00" },
      { name: "Corte degradê + barba + pigmentação em ambos", price: "R$ 100,00" },
      { name: "Barba", price: "R$ 40,00" },
      { name: "Corte + sobrancelha na gilete", price: "R$ 60,00" },
      { name: "Corte simples na máquina (1 pente)", price: "R$ 30,00" },
      { name: "Corte pai e filho", price: "R$ 80,00" },
      { name: "Corte simples na máquina (1 cm) + pigmentação", price: "R$ 45,00" },
      { name: "Acabamento + sobrancelha", price: "R$ 30,00" },
      { name: "Depilação nasal e orelha", price: "R$ 20,00" },
    ],
  },
  {
    id: "matheus",
    name: "Matheus",
    role: "Barbeiro",
    services: [
      { name: "Corte social", price: "R$ 40,00" },
      { name: "Corte disfarçado", price: "R$ 40,00" },
      { name: "Corte navalhado", price: "R$ 45,00" },
      { name: "Corte social + barba", price: "R$ 80,00" },
      { name: "Corte disfarçado + barba", price: "R$ 80,00" },
      { name: "Corte navalhado + barba", price: "R$ 85,00" },
      { name: "Avaliação de prótese capilar", price: "Grátis" },
      { name: "Barba", price: "R$ 40,00" },
      { name: "Corte social + sobrancelha na gilete", price: "R$ 60,00" },
      { name: "Corte disfarçado + sobrancelha na gilete", price: "R$ 50,00" },
      { name: "Corte navalhado + sobrancelha na gilete", price: "R$ 55,00" },
      { name: "Corte disfarçado + pigmentação", price: "R$ 50,00" },
      { name: "Corte navalhado + pigmentação", price: "R$ 55,00" },
      { name: "Acabamento (pezinho)", price: "R$ 20,00" },
      { name: "Limpeza de pele", price: "R$ 35,00" },
      { name: "Corte disfarçado + barba + pigmentação", price: "R$ 100,00" },
      { name: "Corte navalhado + barba + pigmentação", price: "R$ 95,00" },
      { name: "Corte simples (1 pente)", price: "R$ 30,00" },
      { name: "Depilação nasal e orelha", price: "R$ 20,00" },
      { name: "Corte + barbearia terapêutica + limpeza de pele", price: "R$ 100,00" },
      { name: "Corte + limpeza de pele", price: "R$ 70,00" },
      { name: "Selagem", price: "R$ 100,00" },
      { name: "Corte + selagem", price: "R$ 140,00" },
    ],
  },
];
