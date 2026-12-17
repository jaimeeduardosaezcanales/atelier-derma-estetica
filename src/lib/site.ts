export const SITE = {
  name: "Atelier Derma",
  slug: "atelier-derma",
  vertical: "clinic",
  tagline: "Armonización facial natural con médicos acreditados, insumos certificados ISP y agenda sin esperas.",
  description: "Demo Medicina Estética de Studio Onyx impulsada por Clinyx: selector facial interactivo, abono descontable y ficha clínica Ley 20.584.",
  url: "https://atelier-derma.cl",
  lang: "es",
  locale: "es_CL",
  email: "agenda@atelierderma-demo.cl",
  phone: "56912345678",
  phoneDisplay: "+56 9 1234 5678",
  city: "Santiago · Valdivia",
  whatsappHref(message = "Hola, me gustaría recibir más información.") {
    const clean = this.phone.replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  },
} as const;
