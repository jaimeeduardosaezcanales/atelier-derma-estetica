import type { ZoneId } from "@/data/clinic";

// Áreas pulsables del dibujo. El control accesible son los radios junto al rostro.
const AREAS: Record<ZoneId, string[]> = {
  mirada: ["M112 138 Q200 96 288 138 L292 218 Q200 196 108 218 Z"],
  piel: [
    "M108 232 Q140 222 166 240 Q170 290 140 312 Q112 290 108 232 Z",
    "M292 232 Q260 222 234 240 Q230 290 260 312 Q288 290 292 232 Z",
  ],
  labios: ["M158 330 Q200 306 242 330 Q224 362 200 362 Q176 362 158 330 Z"],
  contorno: ["M122 340 Q156 372 200 372 Q244 372 278 340 Q254 420 200 430 Q146 420 122 340 Z"],
};

export function FaceMap({ selected, onSelect }: { selected: ZoneId; onSelect: (id: ZoneId) => void }) {
  return (
    <svg viewBox="0 0 400 500" className="h-auto w-full" aria-hidden="true">
      {(Object.keys(AREAS) as ZoneId[]).map((id) => (
        <g key={id} onClick={() => onSelect(id)} className="face-area" data-active={id === selected}>
          {AREAS[id].map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      ))}
      <g className="face-line">
        {/* contorno, cuello y pelo */}
        <path pathLength={1} d="M96 190 C96 100 142 56 200 56 C258 56 304 100 304 190 C304 270 292 340 262 386 C242 418 222 436 200 436 C178 436 158 418 138 386 C108 340 96 270 96 190 Z" />
        <path pathLength={1} d="M158 410 C158 440 152 466 122 490 M242 410 C242 440 248 466 278 490" />
        <path pathLength={1} d="M96 214 C70 150 76 76 140 44 C200 14 282 30 312 96 C326 128 322 176 304 210 M106 150 C150 148 200 118 224 68 C240 112 268 140 302 152" />
        {/* orejas */}
        <path pathLength={1} d="M96 214 C78 208 78 262 102 270 M304 214 C322 208 322 262 298 270" />
        {/* cejas y ojos cerrados */}
        <path pathLength={1} d="M128 188 Q152 172 180 186 M220 186 Q248 172 272 188" />
        <path pathLength={1} d="M134 210 Q155 222 176 210 M224 210 Q245 222 266 210" />
        {/* nariz y labios */}
        <path pathLength={1} d="M200 206 C200 244 190 268 186 280 Q198 292 214 282" />
        <path pathLength={1} d="M168 334 Q186 320 200 328 Q214 320 232 334 Q200 362 168 334 Z M168 334 Q200 340 232 334" />
      </g>
    </svg>
  );
}
