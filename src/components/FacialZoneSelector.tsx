"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";

const ZONES = [
  {
    id: "tercio-superior",
    label: "Tercio Superior (Frente, entrecejo y mirada)",
    treatment: "Toxina Botulínica Preventiva o Correctiva",
    duration: "Efecto 4 a 6 meses · Control a los 14 días incluido",
    fromClp: "$240.000",
    benefits: [
      "Suaviza líneas de expresión sin congelar tu gestualidad natural",
      "Aplicación en 30 minutos con reintegro inmediato a tu rutina",
      "Producto con registro ISP abierto frente al paciente",
    ],
  },
  {
    id: "piel-colageno",
    label: "Calidad de Piel & Flacidez (Bioestimulación)",
    treatment: "Bioestimuladores de Colágeno + Skinbooster",
    duration: "Efecto progresivo 12 a 18 meses",
    fromClp: "$390.000",
    benefits: [
      "Activa tu propio colágeno tipo I y III sin aportar volumen artificial",
      "Mejora textura, poros, luminosidad y firmeza en rostro y cuello",
      "Protocolo personalizado según edad biológica de la piel",
    ],
  },
  {
    id: "labios",
    label: "Labios & Perfilado Natural",
    treatment: "Hidratación y Definición con Ácido Hialurónico",
    duration: "Efecto 9 a 12 meses",
    fromClp: "$290.000",
    benefits: [
      "Devuelve hidratación, contorno y simetría sin efecto artificial",
      "Anestesia tópica médica y microcánula para minimizar hematomas",
      "Seguimiento post-procedimiento directo en ficha Clinyx",
    ],
  },
  {
    id: "contorno",
    label: "Contorno Mandibular, Ojeras & Mentón",
    treatment: "Armonización Facial Estructural",
    duration: "Efecto 12 a 15 meses",
    fromClp: "$340.000",
    benefits: [
      "Restaura soporte facial profundo para un aspecto descansado",
      "Evaluación anatómica previa para definir dosis mínimas efectivas",
      "Abono de evaluación ($15.000) 100% descontable del tratamiento",
    ],
  },
] as const;

export function FacialZoneSelector() {
  const [selectedId, setSelectedId] = useState<string>(ZONES[0].id);
  const zone = ZONES.find((z) => z.id === selectedId) ?? ZONES[0];

  const waHref = SITE.whatsappHref(
    `Hola Atelier Derma, me interesa evaluar la zona "${zone.label}" (${zone.treatment}). Quiero agendar mi evaluación médica.`
  );

  return (
    <div className="grid gap-8 rounded-2xl border border-ghost-strong bg-bg p-6 sm:p-8 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-5">
        <p className="type-label mb-2">1. Selecciona tu zona u objetivo</p>
        {ZONES.map((z) => {
          const active = z.id === zone.id;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => setSelectedId(z.id)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${
                active
                  ? "border-primary bg-primary font-medium text-on-primary"
                  : "border-ghost-strong bg-surface text-on-surface hover:border-primary"
              }`}
            >
              <span>{z.label}</span>
              <ArrowRight className={`h-4 w-4 shrink-0 ${active ? "opacity-100" : "opacity-40"}`} />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-ghost bg-surface p-6 lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
              <Sparkles className="h-4 w-4" />
              Protocolo médico sugerido
            </span>
            <span className="rounded-md border border-ghost-strong bg-bg px-2.5 py-1 font-mono text-xs font-semibold text-on-surface">
              Desde {zone.fromClp}
            </span>
          </div>

          <h3 className="type-h3 mt-4 text-on-surface">{zone.treatment}</h3>
          <p className="mt-1 text-xs text-on-surface-variant">{zone.duration}</p>

          <ul className="mt-5 space-y-2.5 text-sm text-on-surface-variant">
            {zone.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-ghost pt-5">
          <a
            href="#agendar"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            Reservar evaluación ($15.000 descontable) <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-ghost-strong bg-bg px-4 text-sm font-medium text-on-surface hover:bg-raised"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
