"use client";

import { useState } from "react";
import { ZONES, type ZoneId } from "@/data/clinic";

const OFFER = ["Martes 11:30", "Jueves 18:30"];

/** Conversación guionada: no hay modelo ni envío detrás. */
export function ChatDemo({ zoneId }: { zoneId: ZoneId }) {
  const [picked, setPicked] = useState<string | null>(null);
  const zone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0];

  return (
    <div className="rounded-3xl bg-surface p-5 text-on-surface sm:p-6">
      <p className="mb-4 border-b border-ghost pb-3 text-sm text-outline">Simulación de chat de agendamiento</p>
      <div className="space-y-3 text-sm" aria-live="polite">
        <p className="bubble-me">Hola, quiero consultar por {zone.label.toLowerCase()}.</p>
        <p className="bubble">Hola. Antes de hablar de tratamientos partimos con una evaluación. Tengo estas horas:</p>
        {picked ? (
          <>
            <p className="bubble-me">{picked}</p>
            <p className="bubble">Queda apartada para el {picked.toLowerCase()}. Te mando el enlace del abono.</p>
            <button type="button" className="btn-quiet" onClick={() => setPicked(null)}>
              Repetir conversación
            </button>
          </>
        ) : (
          <div className="flex flex-wrap justify-end gap-2">
            {OFFER.map((option) => (
              <button key={option} type="button" className="btn-quiet" onClick={() => setPicked(option)}>
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
