import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="night py-10">
      <div className="shell flex flex-wrap items-baseline justify-between gap-4 text-sm text-on-night-soft">
        <p className="font-display text-lg text-on-night">{SITE.name}</p>
        <p>Demostración desarrollada por Studio Onyx. No presta servicios médicos.</p>
      </div>
    </footer>
  );
}
