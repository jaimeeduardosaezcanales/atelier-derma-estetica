"use client";

import { useState } from "react";
import { Booking, type Slot, type Step } from "@/components/Booking";
import { ChatDemo } from "@/components/ChatDemo";
import { FaceMap } from "@/components/FaceMap";
import { CLINIC, ZONES, formatClp, type ZoneId } from "@/data/clinic";

export function Experience() {
  const [zoneId, setZoneId] = useState<ZoneId>("mirada");
  const [slot, setSlot] = useState<Slot>(null);
  const [step, setStep] = useState<Step>("zona");
  const zone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0];

  function reserve(id: ZoneId) {
    setZoneId(id);
    setStep("hora");
    document.getElementById("reserva")?.scrollIntoView();
  }

  return (
    <>
      <section className="night">
        <div className="shell grid items-center gap-x-12 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_auto] lg:py-14">
          <div className="lg:self-end">
            <h1 className="type-display">Primero conversamos sobre tu rostro. Después, el tratamiento.</h1>
            <p className="mt-5 max-w-md text-lg text-on-night-soft">Elige la zona que te interesa en el dibujo.</p>
          </div>

          <div className="mx-auto my-3 w-full max-w-[8.5rem] sm:max-w-xs lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:my-0 lg:max-w-md">
            <FaceMap selected={zoneId} onSelect={setZoneId} />
          </div>

          <div className="lg:self-start">
            <fieldset className="lg:mt-7 flex flex-wrap gap-2">
              <legend className="sr-only">Zona del rostro</legend>
              {ZONES.map((z) => (
                <label key={z.id} className="choice choice-night">
                  <input type="radio" name="zona" checked={z.id === zoneId} onChange={() => setZoneId(z.id)} />
                  <span>{z.label}</span>
                </label>
              ))}
            </fieldset>

            <div className="mt-5 border-t border-night-line pt-5 lg:mt-8 lg:pt-6" aria-live="polite">
              <h2 className="type-h2">{zone.treatment}</h2>
              <p className="mt-2 text-on-night-soft tabular-nums">
                Desde {formatClp(zone.fromClp)} · {zone.minutes} minutos · valor de ejemplo
              </p>
              <button type="button" className="btn btn-light mt-4" onClick={() => reserve(zone.id)}>
                Reservar evaluación
              </button>
              <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-clay-soft">En la consulta conversamos</dt>
                  <dd className="mt-1">{zone.talk}</dd>
                </div>
                <div>
                  <dt className="text-clay-soft">Qué esperar</dt>
                  <dd className="mt-1">{zone.expect}</dd>
                </div>
              </dl>
            </div>
          </div>

        </div>
      </section>

      <section id="valores" className="section-pad">
        <div className="shell max-w-3xl">
          <h2 className="type-h2">Carta de valores</h2>
          <p className="mt-3 text-on-surface-variant">
            Valores referenciales de ejemplo. La indicación y el precio final se definen en la evaluación.
          </p>
          <ul className="mt-10">
            {ZONES.map((z) => (
              <li key={z.id} className="border-b border-ghost">
                <button type="button" className="menu-row" onClick={() => reserve(z.id)}>
                  <span>
                    <span className="type-h3 block">{z.treatment}</span>
                    <span className="text-sm text-on-surface-variant">{z.label}</span>
                  </span>
                  <span className="menu-dots" aria-hidden="true" />
                  <span className="tabular-nums">{formatClp(z.fromClp)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="reserva" className="section-pad bg-raised">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="type-h2">Reserva tu evaluación</h2>
            <p className="mt-4 max-w-sm text-on-surface-variant">
              Tres pasos, con un abono de {formatClp(CLINIC.abonoMontoClp)} simulado. Puedes recorrerlo completo.
            </p>
          </div>
          <Booking zoneId={zoneId} onZone={setZoneId} slot={slot} onSlot={setSlot} step={step} onStep={setStep} />
        </div>
      </section>

      <section id="chat" className="night section-pad">
        <div className="shell grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="type-h2">También se agenda conversando</h2>
            <p className="mt-4 max-w-md text-on-night-soft">
              Así se vería una paciente pidiendo hora por chat, a cualquier hora.
            </p>
          </div>
          <ChatDemo zoneId={zoneId} />
        </div>
      </section>
    </>
  );
}
