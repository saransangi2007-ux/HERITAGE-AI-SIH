import { useState } from "react";
import { useDetail } from "./context";
import { EvidenceCard } from "../../components/monuments/EvidenceCard";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";
import { cls, evidenceTypeLabel } from "../../lib/utils";
import type { EvidenceType } from "../../lib/types";

const CATEGORIES = [
  "All",
  "historical-photograph",
  "archaeological-record",
  "historical-sketch",
  "architectural-plan",
  "research-paper",
  "excavation-finding",
  "similar-structure",
  "heritage-documentation",
] as const;

export function EvidencePage() {
  const m = useDetail();
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");

  const records = m.evidence.filter((e) => cat === "All" || e.type === (cat as EvidenceType));

  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHeading
          eyebrow="Evidence explorer"
          title="Every reconstruction claim, traced to a source"
          subtitle="Click any reconstructed component on the confidence page and the supporting evidence appears. Below is the full evidence register for the Sun Temple — each record shows its type, date, source, reliability and license status."
        />
      </Reveal>

      <Reveal>
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-sand-100/10 bg-ink-900 p-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cls(
                "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                cat === c ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:bg-sand-100/5 hover:text-sand-100",
              )}
            >
              {c === "All" ? "All" : evidenceTypeLabel(c)}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {records.map((e, i) => (
          <Reveal key={e.id} delay={(i % 3) * 0.05}>
            <EvidenceCard evidence={e} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="rounded-2xl border border-sand-100/10 bg-ink-900/60 p-6 text-sm leading-relaxed text-sand-300">
          <div className="font-serif text-xl text-sand-50">Data provenance policy</div>
          <p className="mt-2">
            HeritageAI draws only on legitimate open, public-domain or licensed sources — ASI documentation, UNESCO
            records, Wikimedia Commons, open-access research, public-domain historical photographs and user-uploaded
            licensed material. Every record carries its source, date, author and license where available. No copyrighted
            material is scraped or reused without permission.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
