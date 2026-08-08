import { cls } from "../../lib/utils";

/** SVG circular confidence ring. */
export function Ring({
  value,
  size = 120,
  stroke = 9,
  color = "#bd9337",
  trackColor = "rgba(250,246,236,0.10)",
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  label?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - value / 100);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1)", filter: `drop-shadow(0 0 8px ${color}55)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cls("font-serif font-semibold leading-none", label ? "text-2xl" : "text-3xl")}>
          {Math.round(value)}%
        </span>
        {label && (
          <span className="mt-1 px-2 text-center text-[10px] font-medium uppercase tracking-wider text-sand-400">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
