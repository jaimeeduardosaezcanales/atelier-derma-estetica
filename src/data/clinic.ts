export const CLINIC = {
  doctor: "Dra. Valentina Errázuriz",
  specialty: "Medicina Estética Facial & Dermatología Clínica",
  address: "Av. Nueva Costanera 3920, Vitacura",
  tenantSlug: "atelier-derma",
  abonoMontoClp: 15000,
} as const;

export interface TreatmentOption {
  id: string;
  name: string;
  category: string;
  durationMin: number;
  estimatedFromClp: number;
  summary: string;
}

export const TREATMENTS: TreatmentOption[] = [
  {
    id: "evaluacion-facial",
    name: "Evaluación Médica Facial 3D",
    category: "Diagnóstico",
    durationMin: 40,
    estimatedFromClp: 15000,
    summary: "Diagnóstico dermatológico y plan de armonización natural. Abono 100% descontable del procedimiento.",
  },
  {
    id: "toxina-botulinica",
    name: "Toxina Botulínica (3 Zonas)",
    category: "Expresión Natural",
    durationMin: 35,
    estimatedFromClp: 240000,
    summary: "Suaviza líneas de frente, entrecejo y patas de gallo preservando movilidad natural. Incluye control a los 14 días.",
  },
  {
    id: "bioestimuladores",
    name: "Bioestimuladores de Colágeno",
    category: "Calidad de Piel",
    durationMin: 45,
    estimatedFromClp: 390000,
    summary: "Firmeza y luminosidad progresiva con productos certificados ISP de máxima trazabilidad.",
  },
  {
    id: "acido-hialuronico",
    name: "Perfilado Labial & Ácido Hialurónico",
    category: "Armonización",
    durationMin: 45,
    estimatedFromClp: 290000,
    summary: "Hidratación y simetría facial respetando tus proporciones anatómicas, sin sobrecorrección.",
  },
];

export function formatClp(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}
