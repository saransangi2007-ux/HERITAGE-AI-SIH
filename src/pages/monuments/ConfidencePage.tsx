import { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldAlert, TableProperties } from "lucide-react";
import { useDetail } from "./context";
import { ConfidenceCard } from "../../components/monuments/ConfidenceCard";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";
import { cls } from "../../lib/utils";
import type { EvidenceLevel } from "../../lib/types";
import { EVIDENCE_LEVEL_META } from "../../lib/data/konark";

const FILTERS: ("All" | EvidenceLevel)[] = ["All", "Verified", "Inferred", "Speculative"];

export function ConfidencePage() {
  const m = useDetail();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedEvidence, setSelectedEvidence] = useState<string | null>(null);

  const components = m.components.filter((c) => filter === "All" || c.evidenceLevel === filter);
  const avg = Math.round(m.components.reduce((s, c) => s + c.confidence, 0) / m.components.length);

  const selectedEvidenceRecord = m.evidence.find((e) => e.id === selectedEvidence);

  return (
    <div className="space-y-12">
      <Reveal>
        <SectionHeading
          eyebrow="Confidence / probability system"
          title="Not one score — a component-level map of certainty"
          subtitle="Confidence expresses how strongly the available evidence supports each reconstructed component. It is never presented as historical certainty: surviving fabric scores high, pattern-based inference scores mid, and hypotheses score low."
        />
      </Reveal>

      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sand-100/10 bg-ink-900/60 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 font-serif text-xl text-gold-300">
              {avg}%
            </div>
            <div>
              <div className="text-sm font-semibold text-sand-50">Mean reconstruction confidence</div>
              <div className="text-xs text-sand-400">Across {m.components.length} reconstructed components</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-full border border-sand-100/15 bg-ink-900 p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cls(
                  "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  filter === f ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:text-sand-100",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-5">
          {components.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.03}>
              <ConfidenceCard
                component={c}
                evidence={m.evidence}
                expanded={c.evidenceLevel === "Speculative"}
                onSelectEvidence={setSelectedEvidence}
              />
            </Reveal>
          ))}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-36 lg:self-start">
          <div className="rounded-2xl border border-sand-100/10 bg-ink-900/60 p-5">
            <h3 className="flex items-center gap-2 font-serif text-xl text-sand-50">
              <TableProperties size={17} className="text-gold-400" /> Classification guide
            </h3>
            <div className="mt-4 space-y-4">
              {(Object.keys(EVIDENCE_LEVEL_META) as EvidenceLevel[]).map((lvl) => (
                <div key={lvl} className="flex gap-3">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: EVIDENCE_LEVEL_META[lvl].color }} />
                  <div>
                    <div className="text-sm font-semibold" style={{ color: EVIDENCE_LEVEL_META[lvl].color }}>
                      {lvl}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-sand-400">{EVIDENCE_LEVEL_META[lvl].description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedEvidenceRecord && (
            <div className="rounded-2xl border border-gold-300/30 bg-gold-400/5 p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-400">Selected evidence</div>
              <h4 className="mt-1 font-serif text-lg leading-snug text-sand-50">{selectedEvidenceRecord.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-sand-300">{selectedEvidenceRecord.description}</p>
              <div className="mt-3 text-xs text-sand-400">
                {selectedEvidenceRecord.date} · {selectedEvidenceRecord.source}
              </div>
              <Link to="/monuments/konark/evidence" className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-gold-300 hover:text-gold-200">
                Open in evidence explorer →
              </Link>
            </div>
          )}

          <div className="rounded-2xl border border-terra-400/25 bg-terra-500/10 p-5">
            <div className="flex items-start gap-3">
              <ShieldAlert size={16} className="mt-0.5 shrink-0 text-terra-300" />
              <p className="text-xs leading-relaxed text-terra-200">
                Prototype note: these confidence values are <strong>sample demonstration values</strong> assembled from
                the evidence dataset, not outputs of a scientifically calibrated model. The scoring engine is part of the
                production roadmap.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
