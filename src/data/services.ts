export type CategoryId = "cortes" | "barba" | "combos" | "sobrancelha" | "tratamentos";

export interface Service {
  name: string;
  price: string;
  categoria: CategoryId;
}

export interface Professional {
  id: string;
  name: string;
  role: string;
  specialties: string;
  services: Service[];
}

/** Taxa da maquininha: vale para todos os profissionais. */
export const CARD_FEE_NOTICE = "Valores sujeitos a taxa adicional no crédito ou débito.";

export const BOOKING_URL = "https://topsalao.com/app/index.html?id=30506";
export const WHATSAPP_URL =
  "https://wa.me/5524988214214?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20barbearia%20Paulo%20e%20Sonely.";
/** WhatsApp com o serviço e o profissional já escritos na mensagem. */
export const whatsappServiceUrl = (service: string, professional: string) =>
  `https://wa.me/5524988214214?text=${encodeURIComponent(
    `Olá! Gostaria de agendar ${service} com ${professional} na barbearia Paulo e Sonely.`,
  )}`;

export interface OpeningRow {
  label: string;
  hours: string;
  /** 0 = domingo … 6 = sábado */
  days: number[];
  opens?: string;
  closes?: string;
}

/** Horário confirmado pelo Victor em 11/11/2026. */
export const OPENING_HOURS: OpeningRow[] = [
  {
    label: "Segunda a sexta",
    hours: "9h às 19h",
    days: [1, 2, 3, 4, 5],
    opens: "09:00",
    closes: "19:00",
  },
  { label: "Sábado", hours: "9h às 17h", days: [6], opens: "09:00", closes: "17:00" },
  { label: "Domingo", hours: "Fechado", days: [0] },
];

export const ADDRESS = {
  street: "R. Pref. Walter Franklin, 141",
  complement: "Galeria Central, Loja 9",
  district: "Centro",
  city: "Três Rios",
  state: "RJ",
} as const;
export const MAPS_URL = "https://maps.app.goo.gl/kcDCNJECPr96LuHE8";
/** Abre direto a janela de avaliação no perfil do Google da barbearia. */
export const GOOGLE_REVIEW_URL = "https://g.page/r/Ca0NzmD7puM7ECE/review";

export const categories: { id: CategoryId | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "cortes", label: "Cortes" },
  { id: "barba", label: "Barba" },
  { id: "combos", label: "Combos" },
  { id: "sobrancelha", label: "Sobrancelha e design" },
  { id: "tratamentos", label: "Tratamentos e outros" },
];

export const professionals: Professional[] = [
  {
    id: "sol",
    name: "Sol",
    role: "Design de sobrancelhas & cortes",
    specialties: "Design de sobrancelhas, cílios e cortes femininos",
    services: [
      { name: "Design comum", price: "R$ 30,00", categoria: "sobrancelha" },
      { name: "Design com henna", price: "R$ 40,00", categoria: "sobrancelha" },
      { name: "Design com tinta", price: "R$ 60,00", categoria: "sobrancelha" },
      { name: "Coloração de cílios", price: "R$ 60,00", categoria: "sobrancelha" },
      { name: "Design + brow lamination", price: "R$ 100,00", categoria: "sobrancelha" },
      { name: "Corte médio", price: "a partir de R$ 50,00", categoria: "cortes" },
      { name: "Corte curto feminino (tradicional)", price: "R$ 40,00", categoria: "cortes" },
      { name: "Corte longo", price: "a partir de R$ 60,00", categoria: "cortes" },
      { name: "Buço", price: "R$ 25,00", categoria: "tratamentos" },
      { name: "Corte curto + design", price: "R$ 80,00", categoria: "combos" },
      { name: "Corte social masculino", price: "R$ 40,00", categoria: "cortes" },
      { name: "Coloração de cílios e sobrancelhas", price: "R$ 120,00", categoria: "combos" },
      { name: "Corte médio ou longo + sobrancelhas", price: "R$ 90,00", categoria: "combos" },
    ],
  },
  {
    id: "paulo",
    name: "Paulo",
    role: "Barbeiro",
    specialties: "Degradê, navalhado e barba",
    services: [
      { name: "Corte social na tesoura", price: "R$ 40,00", categoria: "cortes" },
      { name: "Corte disfarçado (degradê)", price: "R$ 40,00", categoria: "cortes" },
      { name: "Corte navalhado", price: "R$ 45,00", categoria: "cortes" },
      { name: "Corte + barba", price: "R$ 80,00", categoria: "combos" },
      { name: "Corte degradê + pigmentação", price: "R$ 50,00", categoria: "combos" },
      { name: "Acabamento", price: "R$ 20,00", categoria: "tratamentos" },
      { name: "Sobrancelha masculina na gilete", price: "R$ 20,00", categoria: "sobrancelha" },
      { name: "Corte navalhado + barba", price: "R$ 85,00", categoria: "combos" },
      {
        name: "Corte degradê + barba + pigmentação em ambos",
        price: "R$ 100,00",
        categoria: "combos",
      },
      { name: "Barba", price: "R$ 40,00", categoria: "barba" },
      { name: "Corte + sobrancelha na gilete", price: "R$ 60,00", categoria: "combos" },
      { name: "Corte simples na máquina (1 pente)", price: "R$ 30,00", categoria: "cortes" },
      { name: "Corte pai e filho", price: "R$ 80,00", categoria: "combos" },
      {
        name: "Corte simples na máquina (1 cm) + pigmentação",
        price: "R$ 45,00",
        categoria: "combos",
      },
      { name: "Acabamento + sobrancelha", price: "R$ 30,00", categoria: "combos" },
      { name: "Depilação nasal e orelha", price: "R$ 20,00", categoria: "tratamentos" },
    ],
  },
  {
    id: "matheus",
    name: "Matheus",
    role: "Barbeiro",
    specialties: "Cortes, barba, pigmentação, tratamentos e prótese capilar",
    services: [
      { name: "Corte social", price: "R$ 40,00", categoria: "cortes" },
      { name: "Corte disfarçado", price: "R$ 40,00", categoria: "cortes" },
      { name: "Corte navalhado", price: "R$ 45,00", categoria: "cortes" },
      { name: "Corte social + barba", price: "R$ 80,00", categoria: "combos" },
      { name: "Corte disfarçado + barba", price: "R$ 80,00", categoria: "combos" },
      { name: "Corte navalhado + barba", price: "R$ 85,00", categoria: "combos" },
      { name: "Avaliação de prótese capilar", price: "Grátis", categoria: "tratamentos" },
      { name: "Barba", price: "R$ 40,00", categoria: "barba" },
      { name: "Corte social + sobrancelha na gilete", price: "R$ 60,00", categoria: "combos" },
      { name: "Corte disfarçado + sobrancelha na gilete", price: "R$ 50,00", categoria: "combos" },
      { name: "Corte navalhado + sobrancelha na gilete", price: "R$ 55,00", categoria: "combos" },
      { name: "Corte disfarçado + pigmentação", price: "R$ 50,00", categoria: "combos" },
      { name: "Corte navalhado + pigmentação", price: "R$ 55,00", categoria: "combos" },
      { name: "Acabamento (pezinho)", price: "R$ 20,00", categoria: "tratamentos" },
      { name: "Limpeza de pele", price: "R$ 35,00", categoria: "tratamentos" },
      { name: "Corte disfarçado + barba + pigmentação", price: "R$ 100,00", categoria: "combos" },
      { name: "Corte navalhado + barba + pigmentação", price: "R$ 95,00", categoria: "combos" },
      { name: "Corte simples (1 pente)", price: "R$ 30,00", categoria: "cortes" },
      { name: "Depilação nasal e orelha", price: "R$ 20,00", categoria: "tratamentos" },
      {
        name: "Corte + barbearia terapêutica + limpeza de pele",
        price: "R$ 100,00",
        categoria: "combos",
      },
      { name: "Corte + limpeza de pele", price: "R$ 70,00", categoria: "combos" },
      { name: "Selagem", price: "R$ 100,00", categoria: "tratamentos" },
      { name: "Corte + selagem", price: "R$ 140,00", categoria: "combos" },
    ],
  },
  {
    id: "malcon",
    name: "Malcon",
    role: "Barbeiro",
    // Lista de serviços enviada pelo Victor em 12/11/2026.
    specialties: "Degradê, corte na tesoura, barba e pigmentação",
    services: [
      { name: "Corte degradê", price: "R$ 40,00", categoria: "cortes" },
      { name: "Corte social", price: "R$ 40,00", categoria: "cortes" },
      { name: "Corte na tesoura", price: "R$ 45,00", categoria: "cortes" },
      { name: "Corte simples", price: "R$ 30,00", categoria: "cortes" },
      { name: "Barba", price: "R$ 40,00", categoria: "barba" },
      { name: "Corte + barba", price: "R$ 80,00", categoria: "combos" },
      { name: "Corte + cavanhaque", price: "R$ 60,00", categoria: "combos" },
      { name: "Corte tesoura + barba", price: "R$ 85,00", categoria: "combos" },
      { name: "Corte + pigmentação", price: "R$ 50,00", categoria: "combos" },
      { name: "Barba + pezinho", price: "R$ 60,00", categoria: "combos" },
      { name: "Pezinho", price: "R$ 20,00", categoria: "tratamentos" },
    ],
  },
];
