import { BookOpen } from "lucide-react";
import type { TimelineEvent } from "../../lib/types";

export function TimelineView({ events }: { events: TimelineEvent[] }) {
  return (
    <ol className="relative space-y-8 border-l border-sand-100/15 pl-8">
      {events.map((e, i) => (
        <li key={e.id} className="relative">
          <span className="absolute -left-[37px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-gold-300/40 bg-ink-900 text-[11px] font-semibold text-gold-300">
            {i + 1}
          </span>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{e.period}</div>
          <h4 className="mt-1 font-serif text-xl text-sand-50">{e.title}</h4>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sand-300">{e.description}</p>
          <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-sand-100/5 px-3 py-2 text-xs text-sand-400">
            <span className="font-semibold text-sand-300">Effect: </span>
            {e.effect}
          </div>
          {e.reference && (
            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-sand-500">
              <BookOpen size={11} className="text-gold-500" /> {e.reference}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
