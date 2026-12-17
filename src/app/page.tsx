import { ArrowRight, Check, MapPin, Minus, ShieldCheck, Stethoscope } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ClinicEstimator } from "@/components/ClinicEstimator";
import { FacialZoneSelector } from "@/components/FacialZoneSelector";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CLINIC, TREATMENTS, formatClp } from "@/data/clinic";
import { SITE } from "@/lib/site";

const DERMA_COMPARISON = [
  {
    axis: "Quién realiza el procedimiento",
    lowcost: "Centros estéticos sin respaldo médico o alta rotación",
    ours: "Exclusivamente médicos cirujanos acreditados en medicina estética",
  },
  {
    axis: "Trazabilidad de insumos",
    lowcost: "Jeringas pre-cargadas sin mostrar marca ni lote",
    ours: "Insumos certificados ISP abiertos y verificados frente al paciente",
  },
  {
    axis: "Criterio estético",
    lowcost: "Paquetes estándar que generan rostros sobrecorregidos",
    ours: "Evaluación anatómica previa enfocada en resultados naturales",
  },
  {
    axis: "Reserva y control posterior",
    lowcost: "Sin seguimiento ni ficha clínica respaldada",
    ours: "Abono $15.000 descontable + control a 14 días + ficha Ley 20.584",
  },
] as const;

const MARQUEE_ITEMS = [
  "MÉDICOS ACREDITADOS",
  "INSUMOS CERTIFICADOS ISP",
  "RESULTADOS NATURALES",
  "ABONO 100% DESCONTABLE",
  "FICHA CLÍNICA CLINYX",
  "CONTROL A LOS 14 DÍAS",
] as const;

export default function ClinicHomePage() {
  return (
    <>
      <Navbar ctaLabel="Agendar evaluación" ctaHref="#agendar" />
      <main>
        {/* Hero Editorial Medicina Estética */}
        <section className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden border-b border-ghost bg-gradient-to-br from-[#231d19] via-[#342a23] to-[#1a1512] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 25%, rgba(232, 205, 170, 0.35), transparent 48%), radial-gradient(circle at 20% 80%, rgba(196, 155, 114, 0.25), transparent 45%)",
            }}
          />

          <div className="shell relative z-10 flex flex-1 flex-col justify-center py-20 sm:py-24">
            <div className="max-w-3xl">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-md border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                  Demo Medicina Estética · Clinyx
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/75">
                  {CLINIC.specialty} · {SITE.city}
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
                Medicina estética facial natural, precisa y con trazabilidad médica real.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
                Dirigida por {CLINIC.doctor}. Armonización sutil, bioestimuladores de colágeno y toxina botulínica con
                insumos certificados ISP, ficha Ley 20.584 y reserva online con abono descontable.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#zonas"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#231d19] transition-opacity hover:opacity-90"
                >
                  Explorar zonas y tratamientos <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE.whatsappHref(`Hola ${SITE.name}, me gustaría agendar una evaluación médica facial.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-medium text-white transition-colors hover:bg-white/20"
                >
                  Consultar por WhatsApp →
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-black/20 backdrop-blur-md">
            <div className="shell grid grid-cols-2 gap-6 py-5 lg:grid-cols-4">
              <div>
                <p className="font-display text-sm font-semibold text-white">Solo médicos acreditados</p>
                <p className="mt-0.5 text-xs text-white/70">Evaluación anatómica previa</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Sello ISP trazable</p>
                <p className="mt-0.5 text-xs text-white/70">Insumos abiertos frente a ti</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Abono $15.000 descontable</p>
                <p className="mt-0.5 text-xs text-white/70">Bloqueo inmediato sin no-show</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Ficha Clinyx Ley 20.584</p>
                <p className="mt-0.5 text-xs text-white/70">Control a los 14 días incluido</p>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <section className="border-b border-ghost bg-surface py-7">
          <div
            className="overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="marquee-track items-center gap-12 px-6">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="shrink-0 font-display text-sm font-semibold tracking-[0.16em] text-on-surface/75">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Aranceles */}
        <section id="especialidades" className="section-pad bg-bg">
          <div className="shell">
            <SectionHeader
              eyebrow="Procedimientos y aranceles"
              title="Valores claros y criterio médico conservador"
              description="Sin promociones agresivas ni dosis ocultas. Cada rostro se evalúa individualmente antes de proponer un plan."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TREATMENTS.map((t) => (
                <Card key={t.id} interactive className="bg-surface">
                  <span className="type-label">{t.category}</span>
                  <h3 className="type-h3 mt-3 text-on-surface">{t.name}</h3>
                  <p className="mt-2 text-sm text-on-surface-variant">{t.summary}</p>
                  <p className="mt-5 font-mono text-xs font-semibold text-primary">
                    Desde {formatClp(t.estimatedFromClp)} · {t.durationMin} min
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contraoferta */}
        <section className="section-pad border-y border-ghost bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Estándar médico"
              title="Por qué elegir una clínica médica frente a centros estéticos masivos"
              description="Tu rostro no es una oferta de descuento: priorizamos seguridad clínica, insumos originales y armonía natural."
            />
            <div className="overflow-hidden rounded-2xl border border-ghost-strong bg-bg">
              <div className="grid grid-cols-12 border-b border-ghost-strong bg-surface px-5 py-3.5 text-xs font-medium uppercase tracking-wider text-outline">
                <div className="col-span-4">Criterio</div>
                <div className="col-span-4">Centro estético masivo</div>
                <div className="col-span-4 text-primary">Atelier Derma</div>
              </div>
              <div className="divide-y divide-ghost">
                {DERMA_COMPARISON.map((row) => (
                  <div key={row.axis} className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:gap-4">
                    <div className="text-sm font-medium text-on-surface sm:col-span-4">{row.axis}</div>
                    <div className="flex items-start gap-2 text-xs text-on-surface-variant sm:col-span-4">
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-outline" />
                      <span>{row.lowcost}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs font-medium text-on-surface sm:col-span-4">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{row.ours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pieza distintiva: Selector Facial */}
        <section id="zonas" className="section-pad bg-bg">
          <div className="shell">
            <SectionHeader
              eyebrow="Selector facial interactivo"
              title="Elige la zona que quieres mejorar y revisa el protocolo médico"
              description="Recomendaciones referenciales orientadas a resultados sobrios, seguros y progresivos."
            />
            <FacialZoneSelector />
          </div>
        </section>

        {/* Agenda Clinyx */}
        <section id="agendar" className="section-pad border-y border-ghost bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Reserva & Abono descontable"
              title="Agenda tu evaluación médica facial en línea"
              description="Reserva con abono de $15.000 (100% descontable si realizas tu procedimiento) conectado directo a Clinyx."
            />
            <ClinicEstimator />
          </div>
        </section>

        {/* Ubicación */}
        <section id="ubicacion" className="section-pad bg-bg">
          <div className="shell grid gap-6 md:grid-cols-3">
            <Card className="bg-surface">
              <Stethoscope className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Dirección Médica</h3>
              <p className="mt-2 text-sm text-on-surface-variant">{CLINIC.doctor}</p>
            </Card>
            <Card className="bg-surface">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Clínica</h3>
              <p className="mt-2 text-sm text-on-surface-variant">
                {CLINIC.address}, {SITE.city}
              </p>
            </Card>
            <Card className="bg-surface">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Respaldo Legal</h3>
              <p className="mt-2 text-sm text-on-surface-variant">
                Consentimiento informado digital y ficha médica inmutable Ley 20.584 / Ley 21.719.
              </p>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
