"use client";

import { CLINIC, DAYS, HOURS, ZONES, formatClp, type ZoneId } from "@/data/clinic";

export type Slot = { day: string; hour: string } | null;
export type Step = "zona" | "hora" | "abono" | "listo";

const STEPS: { id: Step; label: string }[] = [
  { id: "zona", label: "Motivo" },
  { id: "hora", label: "Hora" },
  { id: "abono", label: "Abono" },
];

export function Booking({
  zoneId,
  onZone,
  slot,
  onSlot,
  step,
  onStep,
}: {
  zoneId: ZoneId;
  onZone: (id: ZoneId) => void;
  slot: Slot;
  onSlot: (slot: Slot) => void;
  step: Step;
  onStep: (step: Step) => void;
}) {
  const zone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0];
  const current = step === "listo" ? STEPS.length : STEPS.findIndex((s) => s.id === step);

  return (
    <div className="rounded-3xl bg-surface p-5 sm:p-8">
      <ol className="mb-8 grid grid-cols-3 gap-2 text-sm">
        {STEPS.map((s, i) => (
          <li
            key={s.id}
            aria-current={s.id === step ? "step" : undefined}
            className={`border-t-2 pt-2 ${i <= current ? "border-clay text-on-surface" : "border-ghost text-outline"}`}
          >
            {s.label}
          </li>
        ))}
      </ol>

      <div aria-live="polite">
        {step === "zona" && (
          <fieldset>
            <legend className="type-h3 mb-4">¿Qué quieres conversar?</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {ZONES.map((z) => (
                <label key={z.id} className="choice">
                  <input type="radio" name="motivo" checked={z.id === zoneId} onChange={() => onZone(z.id)} />
                  <span>{z.label}</span>
                </label>
              ))}
            </div>
            <button type="button" className="btn mt-6" onClick={() => onStep("hora")}>
              Elegir hora
            </button>
          </fieldset>
        )}

        {step === "hora" && (
          <div>
            <p className="type-h3 mb-4">Horas de ejemplo</p>
            <div className="space-y-4">
              {DAYS.map((day) => (
                <fieldset key={day}>
                  <legend className="mb-2 text-sm text-on-surface-variant">{day}</legend>
                  <div className="flex flex-wrap gap-2">
                    {HOURS.map((hour) => (
                      <label key={hour} className="choice tabular-nums">
                        <input
                          type="radio"
                          name="hora"
                          checked={slot?.day === day && slot.hour === hour}
                          onChange={() => onSlot({ day, hour })}
                        />
                        <span>{hour}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="btn" disabled={!slot} onClick={() => onStep("abono")}>
                Continuar al abono
              </button>
              <button type="button" className="btn-quiet" onClick={() => onStep("zona")}>
                Volver
              </button>
            </div>
          </div>
        )}

        {step === "abono" && slot && (
          <div>
            <p className="type-h3 mb-4">Abono simulado</p>
            <dl className="divide-y divide-ghost text-sm">
              {[
                ["Paciente", "Paciente de ejemplo"],
                ["Motivo", zone.label],
                ["Hora", `${slot.day}, ${slot.hour}`],
                ["Abono", formatClp(CLINIC.abonoMontoClp)],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-3">
                  <dt className="text-on-surface-variant">{term}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-outline">No se envía, guarda ni cobra nada.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="btn" onClick={() => onStep("listo")}>
                Simular pago aprobado
              </button>
              <button type="button" className="btn-quiet" onClick={() => onStep("hora")}>
                Volver
              </button>
            </div>
          </div>
        )}

        {step === "listo" && slot && (
          <div>
            <p className="type-h3">Así vería tu paciente la confirmación</p>
            <p className="mt-3 text-on-surface-variant">
              {slot.day} a las {slot.hour}, con {CLINIC.doctor}. Motivo: {zone.label.toLowerCase()}. Abono de{" "}
              {formatClp(CLINIC.abonoMontoClp)} registrado.
            </p>
            <button
              type="button"
              className="btn-quiet mt-6"
              onClick={() => {
                onSlot(null);
                onStep("zona");
              }}
            >
              Repetir demostración
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
