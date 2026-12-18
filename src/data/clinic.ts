// Todo es ficticio: profesional, zonas, valores y horas son de ejemplo.
export const CLINIC = {
  doctor: "Dra. Valentina",
  area: "Vitacura, Santiago",
  abonoMontoClp: 15000,
} as const;

export const ZONES = [
  {
    id: "mirada",
    label: "Frente y mirada",
    treatment: "Toxina botulínica",
    fromClp: 240000,
    minutes: 35,
    talk: "Qué gestos quieres conservar al levantar las cejas o sonreír.",
    expect: "El cambio es gradual y temporal. Puede haber marcas pequeñas en los puntos de aplicación.",
  },
  {
    id: "piel",
    label: "Piel y firmeza",
    treatment: "Bioestimuladores de colágeno",
    fromClp: 390000,
    minutes: 45,
    talk: "Cómo sientes tu piel hoy y qué cuidados ya usas en casa.",
    expect: "Suele requerir más de una sesión. La respuesta varía según cada persona.",
  },
  {
    id: "labios",
    label: "Labios",
    treatment: "Ácido hialurónico",
    fromClp: 290000,
    minutes: 45,
    talk: "Si buscas hidratación, contorno o volumen, y cuánto.",
    expect: "Es común que haya hinchazón o moretones los primeros días.",
  },
  {
    id: "contorno",
    label: "Mentón y mandíbula",
    treatment: "Armonización con ácido hialurónico",
    fromClp: 340000,
    minutes: 45,
    talk: "Cómo ves tu perfil y de qué lado te fotografías.",
    expect: "Puede haber sensibilidad unos días. La duración depende de cada caso.",
  },
] as const;

export type ZoneId = (typeof ZONES)[number]["id"];

export const DAYS = ["Martes", "Miércoles", "Jueves"] as const;
export const HOURS = ["10:00", "11:30", "16:00", "18:30"] as const;

export function formatClp(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}
