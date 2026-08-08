import { cls } from "../../lib/utils";

/**
 * Stylised, clearly-labelled AI-assisted reconstruction illustration of the
 * probable original form of the Nalanda Mahavihara — brick monasteries,
 * the Stupa of Sariputra, courtyards and the sacred tank. Interpretive and
 * illustrative, not a claim of historical exactness.
 */
export function NalandaReconstructionArt({
  className,
  label = true,
}: {
  className?: string;
  label?: boolean;
}) {
  return (
    <div className={cls("relative h-full w-full overflow-hidden bg-ink-900", className)}>
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        role="img"
        aria-label="Illustrative reconstruction of the probable form of the Nalanda Mahavihara"
      >
        <defs>
          <linearGradient id="nl-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#23305a" />
            <stop offset="0.4" stopColor="#5a6a8a" />
            <stop offset="0.75" stopColor="#b98a5e" />
            <stop offset="1" stopColor="#e6b878" />
          </linearGradient>
          <radialGradient id="nl-sunglow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe1a0" stopOpacity="0.9" />
            <stop offset="0.6" stopColor="#f0b45c" stopOpacity="0.3" />
            <stop offset="1" stopColor="#f0b45c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nl-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9b283" />
            <stop offset="0.25" stopColor="#b69a68" />
            <stop offset="1" stopColor="#7c6a48" />
          </linearGradient>
          <linearGradient id="nl-brick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b0653f" />
            <stop offset="0.55" stopColor="#a55a36" />
            <stop offset="1" stopColor="#8c4a2c" />
          </linearGradient>
          <linearGradient id="nl-brickdark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#9a5431" />
            <stop offset="1" stopColor="#733d22" />
          </linearGradient>
          <linearGradient id="nl-plaster" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e3d6b6" />
            <stop offset="1" stopColor="#c9b98d" />
          </linearGradient>
          <linearGradient id="nl-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0ddb0" />
            <stop offset="1" stopColor="#c9a24b" />
          </linearGradient>
        </defs>

        {/* Sky & sun */}
        <rect width="1600" height="900" fill="url(#nl-sky)" />
        <circle cx="1240" cy="190" r="360" fill="url(#nl-sunglow)" />
        <g className="animate-pulse-soft">
          <circle cx="1240" cy="190" r="70" fill="url(#nl-gold)" />
        </g>

        {/* Distant trees */}
        <g fill="#4e6b3c" opacity="0.55">
          {[120, 260, 420, 540, 1080, 1240, 1400, 1520].map((x, i) => (
            <circle key={i} cx={x} cy={590 + (i % 3) * 8} r={34 + (i % 4) * 10} />
          ))}
        </g>

        {/* Ground */}
        <path d="M0 620 L1600 620 L1600 900 L0 900 Z" fill="url(#nl-ground)" />
        <path d="M0 620 L1600 620 L1600 645 L0 645 Z" fill="#a08855" opacity="0.5" />

        {/* Site platform / paved terrace */}
        <rect x="300" y="560" width="1000" height="80" rx="6" fill="#b69a68" />
        <rect x="300" y="560" width="1000" height="10" fill="#cdb98d" />
        {/* paving lines */}
        <g stroke="#9c8354" strokeWidth="2" opacity="0.6">
          <line x1="340" y1="575" x2="340" y2="635" />
          <line x1="400" y1="570" x2="400" y2="640" />
          <line x1="1260" y1="575" x2="1260" y2="635" />
          <line x1="1200" y1="570" x2="1200" y2="640" />
        </g>

        {/* ==== Stupa of Sariputra (centre) ==== */}
        <g>
          {/* base platform */}
          <rect x="620" y="470" width="360" height="90" rx="4" fill="url(#nl-brick)" />
          <rect x="620" y="548" width="360" height="12" fill="#6e3c22" opacity="0.7" />
          {/* terrace 1 */}
          <rect x="650" y="400" width="300" height="70" rx="4" fill="url(#nl-brickdark)" />
          {/* terrace 2 with niches */}
          <rect x="680" y="330" width="240" height="70" rx="4" fill="url(#nl-brick)" />
          {[710, 770, 830, 890].map((x) => (
            <path key={x} d={`M ${x} 400 q 12 -20 24 0 z`} fill="#4a2a18" />
          ))}
          {/* terrace 3 */}
          <rect x="710" y="262" width="180" height="68" rx="4" fill="url(#nl-brickdark)" />
          {[735, 785, 835, 885].map((x) => (
            <path key={x} d={`M ${x} 330 q 10 -16 20 0 z`} fill="#3d2213" />
          ))}
          {/* upper drum */}
          <rect x="750" y="210" width="100" height="52" rx="4" fill="url(#nl-brick)" />
          {/* harmika */}
          <rect x="778" y="192" width="44" height="20" rx="3" fill="url(#nl-plaster)" />
          {/* umbrella */}
          <path d="M 790 192 q 10 -26 20 0 Z" fill="url(#nl-gold)" />
          <circle cx="800" cy="180" r="6" fill="url(#nl-gold)" />
          {/* stairway to stupa */}
          <path d="M 760 560 L 840 560 L 800 480 Z" fill="#8c6a42" opacity="0.85" />
          <g stroke="#6e5233" strokeWidth="3">
            <line x1="770" y1="540" x2="830" y2="540" />
            <line x1="780" y1="520" x2="820" y2="520" />
          </g>
        </g>

        {/* ==== Monastery Block (left) ==== */}
        <g>
          <rect x="330" y="470" width="230" height="90" rx="4" fill="url(#nl-brick)" />
          {/* courtyard */}
          <rect x="360" y="480" width="70" height="50" fill="#7c6a48" />
          {/* cells */}
          <g fill="url(#nl-brickdark)">
            {Array.from({ length: 5 }).map((_, i) => (
              <rect key={i} x={448 + i * 20} y="488" width="14" height="60" />
            ))}
          </g>
          {/* upper storey */}
          <rect x="330" y="408" width="230" height="62" rx="4" fill="url(#nl-brick)" />
          {[350, 385, 420, 455, 490, 525].map((x) => (
            <path key={x} d={`M ${x} 470 q 12 -18 24 0 z`} fill="#4a2a18" />
          ))}
          {/* parapet */}
          <rect x="330" y="400" width="230" height="8" fill="#6e3c22" />
        </g>

        {/* ==== Monastery Block (right) ==== */}
        <g>
          <rect x="1040" y="470" width="230" height="90" rx="4" fill="url(#nl-brick)" />
          <rect x="1068" y="480" width="70" height="50" fill="#7c6a48" />
          <g fill="url(#nl-brickdark)">
            {Array.from({ length: 5 }).map((_, i) => (
              <rect key={i} x={1158 + i * 20} y="488" width="14" height="60" />
            ))}
          </g>
          <rect x="1040" y="408" width="230" height="62" rx="4" fill="url(#nl-brick)" />
          {[1060, 1095, 1130, 1165, 1200, 1235].map((x) => (
            <path key={x} d={`M ${x} 470 q 12 -18 24 0 z`} fill="#4a2a18" />
          ))}
          <rect x="1040" y="400" width="230" height="8" fill="#6e3c22" />
        </g>

        {/* ==== Lecture halls (front) ==== */}
        <g>
          <rect x="560" y="520" width="180" height="40" rx="3" fill="url(#nl-brickdark)" />
          <rect x="860" y="520" width="180" height="40" rx="3" fill="url(#nl-brickdark)" />
          <g fill="#e3d6b6">
            {[590, 630, 670, 710].map((x) => (
              <rect key={x} x={x} y="525" width="14" height="30" />
            ))}
            {[890, 930, 970, 1010].map((x) => (
              <rect key={x} x={x} y="525" width="14" height="30" />
            ))}
          </g>
        </g>

        {/* ==== Votive stupas ==== */}
        <g>
          {[[500, 600], [960, 605], [1010, 598]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M ${x - 22} ${y} A 22 22 0 0 1 ${x + 22} ${y} Z`} fill="url(#nl-brickdark)" />
              <rect x={x - 6} y={y - 16} width="12" height="16" rx="2" fill="url(#nl-plaster)" />
            </g>
          ))}
        </g>

        {/* ==== Sacred tank (front) ==== */}
        <g>
          <rect x="620" y="650" width="360" height="90" rx="8" fill="#5a6a8a" opacity="0.55" />
          <rect x="620" y="650" width="360" height="12" rx="6" fill="#8a7a58" />
          <ellipse cx="800" cy="688" rx="120" ry="22" fill="#7d93b8" opacity="0.7" />
          <g fill="#c9b283">
            {[660, 720, 800, 880, 940].map((x) => (
              <rect key={x} x={x} y="662" width="26" height="6" rx="2" />
            ))}
          </g>
        </g>

        {/* ==== Trees / vegetation ==== */}
        <g>
          {[[210, 610], [1390, 618], [260, 590], [1330, 596]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 5} y={y} width="10" height="30" fill="#5c4727" />
              <circle cx={x} cy={y - 14} r={30 + (i % 2) * 10} fill="#4e6b3c" opacity="0.9" />
              <circle cx={x - 10} cy={y - 8} r={18} fill="#5f7d47" opacity="0.8" />
            </g>
          ))}
        </g>

        {/* dust / atmosphere */}
        <rect width="1600" height="900" fill="#e6b878" opacity="0.05" />
      </svg>

      {label && (
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 text-[10px]">
          <span className="rounded-full bg-ink-950/70 px-3 py-1 text-sand-200 ring-1 ring-gold-300/30 backdrop-blur">
            <span className="text-gold-300">Illustrative AI-assisted reconstruction</span> — probable form, not exact record
          </span>
        </div>
      )}
    </div>
  );
}
