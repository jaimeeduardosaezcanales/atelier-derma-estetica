import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Experience } from "@/components/Experience";
import { CLINIC } from "@/data/clinic";

export default function ClinicHomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Experience />
        <section id="ubicacion" className="section-pad">
          <div className="shell max-w-3xl">
            <h2 className="type-h2">La consulta</h2>
            <p className="mt-4 text-on-surface-variant">
              {CLINIC.area}. Atelier Derma, {CLINIC.doctor} y esta dirección son ficticios: es una demostración de
              Studio Onyx.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
