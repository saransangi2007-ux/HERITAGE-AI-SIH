import { Info } from "lucide-react";
import { HeritageGuide } from "../components/chat/HeritageGuide";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";

const CAPABILITIES = [
  "Answers from curated monument data only — no unrestricted guessing",
  "Every answer may cite its source record",
  "Explains reconstruction method, evidence and confidence honestly",
  "States when reliable information is unavailable",
];

export function GuidePage() {
  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="AI Heritage Guide"
            title="Ask the monument"
            subtitle="A knowledge-based guide covering the Sun Temple at Konark and the Nalanda Mahavihara. It answers only from the curated heritage dataset and will not invent historical claims — when evidence is insufficient, it says so."
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <HeritageGuide />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5">
              <div className="rounded-2xl border border-sand-100/10 bg-ink-900/60 p-6">
                <h3 className="font-serif text-xl text-sand-50">What it can answer</h3>
                <ul className="mt-4 space-y-3 text-sm text-sand-300">
                  {[
                    "Who built the Sun Temple at Konark, and when?",
                    "What evidence supports the Nalanda reconstruction?",
                    "When was Nalanda founded and destroyed?",
                    "Why is the monument damaged?",
                    "How did the AI reconstruct this portion?",
                    "What evidence supports this reconstruction?",
                    "What does an 82% confidence score mean?",
                  ].map((q) => (
                    <li key={q} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      “{q}”
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-gold-300/25 bg-gold-400/5 p-6">
                <h3 className="font-serif text-xl text-sand-50">Anti-hallucination design</h3>
                <ul className="mt-4 space-y-2.5">
                  {CAPABILITIES.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-sand-300">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-verified" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-sand-100/10 bg-ink-900/60 p-5 text-xs leading-relaxed text-sand-400">
                <Info size={15} className="mt-0.5 shrink-0 text-gold-400" />
                This prototype uses a deterministic knowledge engine over the local dataset. The production roadmap adds
                retrieval-augmented generation (RAG) over the research library — still constrained to supplied heritage
                documents.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
