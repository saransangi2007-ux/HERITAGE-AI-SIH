import { useState } from "react";
import { Clock3, Hammer } from "lucide-react";
import { useDetail } from "./context";
import { TimelineView } from "../../components/monuments/TimelineView";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";
import { cls } from "../../lib/utils";

export function TimelinePage() {
  const m = useDetail();
  const [mode, setMode] = useState<"history" | "damage">("history");

  return (
    <div className="space-y-10">
      <Reveal>
        <SectionHeading
          eyebrow="Time travel"
          title="Eight centuries of the Sun Temple"
          subtitle="Follow the monument from royal commission through collapse, documentation and conservation. The damage timeline isolates the events that shaped today's ruins."
        />
      </Reveal>

      <Reveal>
        <div className="flex w-fit gap-1.5 rounded-full border border-sand-100/15 bg-ink-900 p-1">
          <button
            onClick={() => setMode("history")}
            className={cls(
              "flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
              mode === "history" ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:text-sand-100",
            )}
          >
            <Clock3 size={14} /> Historical timeline
          </button>
          <button
            onClick={() => setMode("damage")}
            className={cls(
              "flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
              mode === "damage" ? "bg-terra-500 text-sand-50" : "text-sand-300 hover:text-sand-100",
            )}
          >
            <Hammer size={14} /> Damage timeline
          </button>
        </div>
      </Reveal>

      <Reveal>
        {mode === "history" ? (
          <TimelineView events={m.timeline} />
        ) : (
          <TimelineView events={m.damageTimeline} />
        )}
      </Reveal>

      <Reveal>
        <div className="rounded-2xl border border-sand-100/10 bg-ink-900/60 p-6 text-sm leading-relaxed text-sand-300">
          <span className="font-semibold text-sand-100">Reading the timeline honestly:</span> the early dates rest on
          inscriptions and contemporary accounts, while the collapse is dated by a 1627 description of the complete
          temple and the centuries of ruin that follow. Where scholars disagree, both positions are noted rather than
          resolved with false certainty.
        </div>
      </Reveal>
    </div>
  );
}
