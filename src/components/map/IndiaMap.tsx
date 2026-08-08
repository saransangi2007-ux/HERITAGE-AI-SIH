import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import type { Monument } from "../../lib/types";
import { cls } from "../../lib/utils";

/** Project lat/lng into a stylised India map (SVG units). */
const W = 720;
const H = 720;
const MIN_LNG = 68;
const MAX_LNG = 97.5;
const MAX_LAT = 37.5;
const MIN_LAT = 6.5;

const project = (lat: number, lng: number): [number, number] => [
  ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * W,
  ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * H,
];

const BORDER: [number, number][] = [
  [32.5, 68.5], [34.5, 71], [35.5, 74.5], [34, 77.5], [32.5, 78.5], [31.5, 79.5],
  [28.5, 81], [27.2, 87.8], [27.3, 88.6], [27.2, 92.5], [28.5, 96], [28, 97.2],
  [26, 96.5], [24.5, 95.5], [23.5, 93.5], [22, 92.2], [21.3, 90.5], [21.5, 89],
  [22.2, 87.6], [21.5, 86.5], [20, 85.5], [18.5, 83.8], [17, 83], [15.5, 81.5],
  [13.5, 80.2], [11, 79.5], [8.2, 77.7], [8.2, 76.9], [9.5, 76.2], [12, 74.8],
  [15, 73.8], [17.5, 73.2], [18.5, 72.5], [20, 72.3], [22, 72.8], [23.5, 69],
  [24.5, 68.5], [26.5, 70.5], [29, 71.2], [30.5, 71.6], [32, 73.5],
];

const borderPath = () =>
  BORDER.map(([lat, lng], i) => {
    const [x, y] = project(lat, lng);
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ") + " Z";

export function IndiaMap({ monuments }: { monuments: Monument[] }) {
  const [selected, setSelected] = useState<Monument | null>(null);
  const [hovered, setHovered] = useState<Monument | null>(null);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="relative rounded-2xl border border-sand-100/10 bg-[radial-gradient(1200px_500px_at_50%_-10%,rgba(189,147,55,0.10),transparent_60%),#171007] p-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
          {/* sea */}
          <rect width={W} height={H} fill="none" />
          {/* land */}
          <path
            d={borderPath()}
            fill="rgba(201,138,43,0.10)"
            stroke="rgba(226,199,127,0.55)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* inner texture lines */}
          <path
            d={borderPath()}
            fill="none"
            stroke="rgba(226,199,127,0.12)"
            strokeWidth="6"
            strokeLinejoin="round"
            transform="scale(0.97) translate(10 10)"
          />

          {/* grid dots */}
          {monuments.map((m) => {
            const [x, y] = project(m.lat, m.lng);
            const active = selected?.id === m.id;
            return (
              <g key={m.id} className="cursor-pointer" onClick={() => setSelected(m)}>
                {m.fullyImplemented && !active && (
                  <>
                    <circle cx={x} cy={y} r={10} fill="rgba(189,147,55,0.25)" className="animate-ping" style={{ transformOrigin: `${x}px ${y}px` }} />
                    <circle cx={x} cy={y} r={7} fill="rgba(189,147,55,0.35)" />
                  </>
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={active ? 11 : m.fullyImplemented ? 7 : 5}
                  fill={active ? "#d2ac53" : m.fullyImplemented ? "#bd9337" : "#857b6a"}
                  stroke="#faf6ec"
                  strokeWidth="1.5"
                  style={{ filter: active ? "drop-shadow(0 0 8px rgba(210,172,83,0.9))" : undefined }}
                  onMouseEnter={() => setHovered(m)}
                  onMouseLeave={() => setHovered(null)}
                />
                <title>{m.name}</title>
              </g>
            );
          })}
        </svg>

        <div className="absolute left-4 top-4 rounded-full bg-ink-950/70 px-3 py-1.5 text-[11px] text-sand-300 backdrop-blur">
          Stylised map · markers placed by geographic coordinates
        </div>

        {hovered && !selected && (
          <div className="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 rounded-xl border border-gold-300/30 bg-ink-950/90 px-4 py-2 text-center backdrop-blur">
            <div className="text-sm font-semibold text-sand-50">{hovered.name}</div>
            <div className="text-xs text-sand-400">{hovered.state}</div>
          </div>
        )}
      </div>

      <aside className="space-y-4">
        {selected ? (
          <div className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-serif text-2xl leading-tight text-sand-50">{selected.name}</h3>
              <MapPin size={18} className="mt-1 shrink-0 text-gold-400" />
            </div>
            <div className="mt-2 text-sm text-sand-300">{selected.state}</div>
            <dl className="mt-4 space-y-2.5 border-t border-sand-100/10 pt-4 text-sm">
              {[
                ["Era", selected.era],
                ["Century", selected.century],
                ["Dynasty", selected.dynasty],
                ["Style", selected.style],
                ["Condition", selected.condition],
                ["Damage", selected.damageLevel],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt className="text-sand-400">{k}</dt>
                  <dd className="text-right font-medium text-sand-100">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span
                className={cls(
                  "rounded-full px-2.5 py-1 font-semibold",
                  selected.fullyImplemented
                    ? "bg-gold-400/15 text-gold-200"
                    : "bg-sand-100/10 text-sand-400",
                )}
              >
                {selected.fullyImplemented ? "Reconstruction live" : "Coming soon"}
              </span>
            </div>
            {selected.fullyImplemented ? (
              <Link
                to={`/monuments/${selected.id}`}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 py-2.5 text-sm font-semibold text-ink-950 hover:bg-gold-300"
              >
                Enter reconstruction <ExternalLink size={14} />
              </Link>
            ) : (
              <div className="mt-4 rounded-xl bg-sand-100/5 px-4 py-3 text-xs text-sand-400">
                Konark and Nalanda are fully implemented demonstrations; the remaining monuments are queued in the roadmap.
              </div>
            )}
            <button
              onClick={() => setSelected(null)}
              className="mt-3 w-full cursor-pointer text-center text-xs text-sand-500 hover:text-sand-300"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="glass rounded-2xl p-5">
            <h4 className="font-serif text-xl text-sand-50">Heritage network</h4>
            <p className="mt-2 text-sm leading-relaxed text-sand-400">
              Select a marker to inspect a monument. Gold markers are fully reconstructed; stone markers are queued for
              the national digital heritage repository.
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs text-sand-400">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-gold-500 ring-2 ring-sand-50/60" /> Reconstructed
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-stone-500 ring-2 ring-sand-50/60" /> Queued
              </span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
