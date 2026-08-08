import { cls } from "../../lib/utils";

/**
 * Stylised, clearly-labelled AI-assisted reconstruction illustration of the
 * complete Sun Temple, Konark, as a giant chariot of Surya. This is an
 * illustrative hypothesis derived from the evidence dataset — not a claim of
 * historical exactness.
 */
export function KonarkReconstructionArt({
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
        aria-label="Illustrative reconstruction of the complete Sun Temple at Konark"
      >
        <defs>
          <linearGradient id="ha-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b2a4a" />
            <stop offset="0.45" stopColor="#7a4a6b" />
            <stop offset="0.8" stopColor="#c97f4e" />
            <stop offset="1" stopColor="#eab06a" />
          </linearGradient>
          <radialGradient id="ha-sunglow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0.9" />
            <stop offset="0.6" stopColor="#f0b45c" stopOpacity="0.35" />
            <stop offset="1" stopColor="#f0b45c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ha-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9c193" />
            <stop offset="1" stopColor="#b08c59" />
          </linearGradient>
          <linearGradient id="ha-stone" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e0cba0" />
            <stop offset="0.55" stopColor="#d3ba8a" />
            <stop offset="1" stopColor="#a58252" />
          </linearGradient>
          <linearGradient id="ha-tower" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e6d2a6" />
            <stop offset="0.6" stopColor="#d2b882" />
            <stop offset="1" stopColor="#9c7b4d" />
          </linearGradient>
          <linearGradient id="ha-shadow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c9ac79" />
            <stop offset="1" stopColor="#7a5f38" />
          </linearGradient>
          <linearGradient id="ha-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0ddb0" />
            <stop offset="1" stopColor="#c9a24b" />
          </linearGradient>
        </defs>

        {/* Sky & sun */}
        <rect width="1600" height="900" fill="url(#ha-sky)" />
        <circle cx="1230" cy="180" r="340" fill="url(#ha-sunglow)" />
        <g className="animate-pulse-soft">
          <circle cx="1230" cy="180" r="78" fill="url(#ha-gold)" />
          <circle cx="1230" cy="180" r="88" fill="none" stroke="#f0ddb0" strokeOpacity="0.4" strokeWidth="2" />
        </g>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={1230 + Math.cos(a) * 92}
              y1={180 + Math.sin(a) * 92}
              x2={1230 + Math.cos(a) * 112}
              y2={180 + Math.sin(a) * 112}
              stroke="#f0ddb0"
              strokeOpacity="0.55"
              strokeWidth="3"
            />
          );
        })}
        <g stroke="#c9804d" strokeOpacity="0.28" strokeWidth="2" fill="none">
          <ellipse cx="150" cy="600" rx="260" ry="26" />
          <ellipse cx="420" cy="606" rx="300" ry="20" />
          <ellipse cx="1380" cy="602" rx="260" ry="24" />
        </g>

        {/* Ground */}
        <path d="M0 610 L1600 610 L1600 900 L0 900 Z" fill="url(#ha-ground)" />
        <path d="M0 610 L1600 610 L1600 640 L0 640 Z" fill="#b58f5a" opacity="0.4" />

        {/* Temple shadow on ground */}
        <ellipse cx="920" cy="650" rx="640" ry="46" fill="#5f451f" opacity="0.22" />

        {/* ==== Chariot platform ==== */}
        <rect x="320" y="470" width="1130" height="72" rx="4" fill="url(#ha-stone)" />
        <rect x="320" y="536" width="1130" height="14" fill="#6b5433" opacity="0.55" />
        <rect x="300" y="478" width="1170" height="18" rx="3" fill="#c9b98d" />
        {/* parapet merlons */}
        {Array.from({ length: 24 }).map((_, i) => (
          <rect key={i} x={348 + i * 46} y={462} width="22" height="12" rx="2" fill="#bfa678" />
        ))}

        {/* ==== Wheels ==== */}
        {Array.from({ length: 8 }).map((_, i) => {
          const cx = 430 + i * 128;
          const cy = 655;
          return (
            <g key={i} stroke="#4c3a20">
              <circle cx={cx} cy={cy} r="47" fill="#9c7f53" strokeWidth="6" />
              <circle cx={cx} cy={cy} r="40" fill="none" stroke="#6b5433" strokeWidth="2.5" />
              <circle cx={cx} cy={cy} r="13" fill="#6b5433" />
              <circle cx={cx} cy={cy} r="6" fill="#e0cba0" />
              {Array.from({ length: 8 }).map((_, s) => {
                const a = (s * 45 * Math.PI) / 180;
                return (
                  <line
                    key={s}
                    x1={cx + Math.cos(a) * 12}
                    y1={cy + Math.sin(a) * 12}
                    x2={cx + Math.cos(a) * 38}
                    y2={cy + Math.sin(a) * 38}
                    strokeWidth="3"
                  />
                );
              })}
              <circle cx={cx} cy={cy} r="48" fill="none" stroke="#f0ddb0" strokeOpacity="0.35" strokeWidth="2" />
            </g>
          );
        })}

        {/* ==== Deul (main tower) ==== */}
        <g>
          <path
            d="M 520 470 C 548 330 556 240 596 118 C 636 104 706 104 746 118 C 786 240 794 330 822 470 Z"
            fill="url(#ha-tower)"
          />
          {/* masonry courses */}
          <g stroke="#8a6f47" strokeOpacity="0.35" strokeWidth="2" fill="none">
            <path d="M 530 400 C 620 372 720 372 812 400" />
            <path d="M 540 330 C 630 304 712 304 802 330" />
            <path d="M 556 260 C 640 238 700 238 786 260" />
            <path d="M 572 200 C 645 184 695 184 770 200" />
            <path d="M 590 152 C 645 142 695 142 752 152" />
          </g>
          {/* vertical ribs */}
          <g stroke="#a58252" strokeOpacity="0.4" strokeWidth="3">
            <line x1="620" y1="460" x2="632" y2="160" />
            <line x1="671" y1="470" x2="671" y2="135" />
            <line x1="722" y1="460" x2="710" y2="160" />
          </g>
          {/* niche band */}
          <rect x="560" y="412" width="222" height="40" rx="3" fill="#8a6f47" opacity="0.35" />
          {[585, 635, 685, 735].map((x) => (
            <path key={x} d={`M ${x} 452 q 8 -18 16 0 z`} fill="#3e2f1c" />
          ))}
          {/* amalaka ring */}
          <ellipse cx="671" cy="128" rx="64" ry="14" fill="url(#ha-shadow)" />
          <rect x="648" y="108" width="46" height="26" rx="4" fill="url(#ha-shadow)" />
          {/* kalasha finial */}
          <path d="M 656 108 q 15 -26 30 0 Z" fill="url(#ha-gold)" />
          <circle cx="671" cy="92" r="9" fill="url(#ha-gold)" />
        </g>

        {/* ==== Jagamohana (assembly hall) ==== */}
        <g>
          <rect x="855" y="452" width="330" height="42" fill="url(#ha-stone)" />
          {[880, 928, 976, 1024, 1072, 1120, 1168].map((x) => (
            <path key={x} d={`M ${x} 494 q 8 -16 16 0 z`} fill="#3e2f1c" />
          ))}
          <rect x="862" y="402" width="316" height="50" fill="url(#ha-stone)" />
          <rect x="880" y="352" width="280" height="50" fill="url(#ha-stone)" />
          <rect x="902" y="302" width="236" height="50" fill="url(#ha-stone)" />
          <rect x="930" y="252" width="180" height="50" fill="url(#ha-stone)" />
          <path d="M 944 252 L 1020 214 L 1096 252 Z" fill="url(#ha-stone)" />
          <rect x="998" y="200" width="44" height="20" rx="3" fill="url(#ha-shadow)" />
          <path d="M 1002 200 q 18 -24 36 0 Z" fill="url(#ha-gold)" />
          <circle cx="1020" cy="184" r="7" fill="url(#ha-gold)" />
          <g stroke="#8a6f47" strokeOpacity="0.3" strokeWidth="2">
            <line x1="862" y1="427" x2="1178" y2="427" />
            <line x1="880" y1="377" x2="1160" y2="377" />
            <line x1="902" y1="327" x2="1138" y2="327" />
          </g>
        </g>

        {/* ==== Natya mandapa (open dance hall, front) ==== */}
        <g>
          <rect x="1200" y="470" width="236" height="72" fill="url(#ha-shadow)" />
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={1216 + i * 38} y="440" width="16" height="60" fill="url(#ha-tower)" />
          ))}
          <rect x="1200" y="424" width="236" height="16" rx="3" fill="url(#ha-stone)" />
          <rect x="1200" y="404" width="236" height="20" fill="url(#ha-stone)" />
          <path d="M 1210 404 L 1240 372 L 1396 372 L 1426 404 Z" fill="url(#ha-stone)" />
          <rect x="1298" y="340" width="40" height="34" rx="3" fill="url(#ha-shadow)" />
          <path d="M 1304 340 q 14 -22 28 0 Z" fill="url(#ha-gold)" />
        </g>

        {/* ==== Horses (front, rearing) ==== */}
        <g stroke="#3e2f1c" strokeLinecap="round" strokeLinejoin="round">
          {[1360, 1408].map((hx, idx) => (
            <g key={hx} transform={idx === 1 ? "scale(-1,1)" : undefined} transform-origin={`${hx} 560`}>
              <path
                d={`M ${hx - 8} 560 L ${hx + 2} 500 Q ${hx + 8} 470 ${hx + 16} 466 L ${hx + 26} 460 L ${hx + 34} 448 L ${hx + 30} 442 L ${hx + 20} 452 L ${hx + 10} 468 Q ${hx + 4} 480 ${hx + 2} 496`}
                fill="none"
                strokeWidth="7"
              />
              <path d={`M ${hx - 8} 560 L ${hx + 4} 508`} strokeWidth="6" />
              <path d={`M ${hx + 8} 560 L ${hx + 14} 496 L ${hx + 24} 468`} strokeWidth="5" />
            </g>
          ))}
        </g>

        {/* ==== Aruna stambha (restored pillar) ==== */}
        <g>
          <rect x="1480" y="380" width="14" height="180" fill="url(#ha-tower)" />
          <rect x="1474" y="378" width="26" height="14" rx="3" fill="url(#ha-gold)" />
          <circle cx="1487" cy="372" r="10" fill="url(#ha-gold)" />
          <path d="M 1479 380 l 8 -18 8 18 z" fill="#3e2f1c" />
        </g>

        {/* dust / atmosphere */}
        <rect width="1600" height="900" fill="#f0b45c" opacity="0.05" />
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
