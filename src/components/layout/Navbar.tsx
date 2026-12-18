import { SITE } from "@/lib/site";

export function Navbar() {
  return (
    <header className="night border-b border-night-line">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#" className="font-display text-xl">
          {SITE.name}
        </a>
        <nav aria-label="Principal" className="flex items-center gap-6 text-sm">
          <span className="text-clay-soft">Demo ficticio</span>
          <a href="#valores" className="hidden sm:inline">
            Valores
          </a>
          <a href="#chat" className="hidden sm:inline">
            Chat
          </a>
          <a href="#reserva" className="underline">
            Reservar
          </a>
        </nav>
      </div>
    </header>
  );
}
