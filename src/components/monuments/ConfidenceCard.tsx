import { Link } from "react-router-dom";
import { CircleCheck, CircleDashed, CircleX, Info, FileText } from "lucide-react";
import type { EvidenceSource, ReconstructionComponent } from "../../lib/types";
import { EVIDENCE_LEVEL_META } from "../../lib/data/konark";
import { ClassificationBadge } from "../ui/ClassificationBadge";
import { Ring } from "../ui/Ring";
import { confidenceGrade, evidenceTypeLabel } from "../../lib/utils";

function statusIcon(status: ReconstructionComponent["status"]) {
  if (status === "approved")
    return { icon: CircleCheck, label: "Approved", color: "text-verified" };
  if (status === "pending") return { icon: CircleDashed, label: "Pending review", color: "text-inferred" };
  return { icon: CircleX, label: "Rejected", color: "text-terra-300" };
}

export function ConfidenceCard({
  component,
  evidence,
  onSelectEvidence,
  expanded = false,
}: {
  component: ReconstructionComponent;
  evidence: EvidenceSource[];
  onSelectEvidence?: (id: string) => void;
  expanded?: boolean;
}) {
  const meta = EVIDENCE_LEVEL_META[component.evidenceLevel];
  const st = statusIcon(component.status);
  const linkedEvidence = evidence.filter((e) => component.evidenceIds.includes(e.id));

  return (
    <article className="glass rounded-2xl p-5 transition-colors hover:border-gold-300/30">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-serif text-xl leading-snug text-sand-50">{component.name}</h3>
            <ClassificationBadge level={component.evidenceLevel} />
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-sand-300">{component.description}</p>

          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className={`flex items-center gap-1.5 font-medium ${st.color}`}>
              <st.icon size={13} /> {st.label}
            </span>
            <span className="text-sand-500">·</span>
            <span className="text-sand-400">{confidenceGrade(component.confidence)}</span>
          </div>
        </div>

        <Ring value={component.confidence} size={104} stroke={8} color={meta.color} label="confidence" />
      </div>

      <div className="mt-4 rounded-xl border border-sand-100/10 bg-ink-950/50 p-4">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
          <Info size={12} /> Why this confidence
        </div>
        <p className="text-sm leading-relaxed text-sand-300">{component.reasoning}</p>
      </div>

      {(expanded || onSelectEvidence) && (
        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sand-400">
            <FileText size={12} /> Evidence ({linkedEvidence.length})
          </div>
          <div className="flex flex-wrap gap-2">
            {linkedEvidence.map((e) => (
              <button
                key={e.id}
                onClick={() => onSelectEvidence?.(e.id)}
                className="cursor-pointer rounded-full border border-sand-100/15 bg-sand-100/5 px-3 py-1.5 text-left text-xs text-sand-200 transition hover:border-gold-300/50 hover:text-gold-200"
              >
                {evidenceTypeLabel(e.type)} · {e.title.slice(0, 42)}…
              </button>
            ))}
          </div>
        </div>
      )}

      {!onSelectEvidence && (
        <Link
          to="/monuments/konark/evidence"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-gold-300 hover:text-gold-200"
        >
          Open evidence explorer →
        </Link>
      )}
    </article>
  );
}
