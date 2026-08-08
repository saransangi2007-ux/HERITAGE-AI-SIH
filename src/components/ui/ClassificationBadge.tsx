import type { EvidenceLevel } from "../../lib/types";
import { EVIDENCE_LEVEL_META } from "../../lib/data/konark";

export function ClassificationBadge({ level, small }: { level: EvidenceLevel; small?: boolean }) {
  const meta = EVIDENCE_LEVEL_META[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wide ${small ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-[11px]"}`}
      style={{ color: meta.color, background: meta.bg, border: `1px solid ${meta.ring}` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color }} />
      {level}
    </span>
  );
}
