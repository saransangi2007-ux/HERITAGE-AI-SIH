import { CalendarDays, FileText, Star, ExternalLink } from "lucide-react";
import type { EvidenceSource } from "../../lib/types";
import { evidenceTypeLabel } from "../../lib/utils";

export function EvidenceCard({ evidence }: { evidence: EvidenceSource }) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-sand-100/10 bg-ink-900 p-5 transition-colors hover:border-gold-300/30">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-lg leading-snug text-sand-50">{evidence.title}</h3>
          <div className="mt-1 text-xs uppercase tracking-wider text-gold-400">
            {evidenceTypeLabel(evidence.type)}
          </div>
        </div>
        <span className="flex shrink-0 gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={13}
              className={i < evidence.reliability ? "fill-gold-400 text-gold-400" : "text-sand-600"}
            />
          ))}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-sand-300">{evidence.description}</p>

      <dl className="mt-auto space-y-1.5 border-t border-sand-100/10 pt-3 text-xs">
        <div className="flex items-center gap-2 text-sand-400">
          <CalendarDays size={12} className="text-gold-400" />
          {evidence.date}
        </div>
        <div className="flex items-center gap-2 text-sand-400">
          <FileText size={12} className="text-gold-400" />
          <span className="truncate">{evidence.source}</span>
        </div>
        {evidence.author && <div className="pl-5 text-sand-500">by {evidence.author}</div>}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-sand-500">Reliability: {evidence.reliability}/5</span>
          {evidence.url ? (
            <a
              href={evidence.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 font-medium text-gold-300 hover:text-gold-200"
            >
              Source <ExternalLink size={11} />
            </a>
          ) : (
            <span className="text-sand-500">Archival reference</span>
          )}
        </div>
      </dl>
    </article>
  );
}
