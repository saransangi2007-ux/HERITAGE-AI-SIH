import { useMemo, useState } from "react";
import { BookOpen, Download } from "lucide-react";
import { RESEARCH_DOCS, RESEARCH_CATEGORIES } from "../lib/data/research";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { cls } from "../lib/utils";

export function ResearchPage() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const docs = useMemo(
    () =>
      RESEARCH_DOCS.filter(
        (d) =>
          (cat === "All" || d.category === cat) &&
          (!q.trim() || `${d.title} ${d.source} ${d.author} ${d.description}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [cat, q],
  );

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Research library"
            title="Sources behind every reconstruction"
            subtitle="An open, attributed library of the documents, photographs and reports that ground HeritageAI's reconstructions. Every item carries its source, author, date, license and a reliability rating."
          />
        </Reveal>

        <div className="mt-8 space-y-4">
          <div className="flex flex-col gap-4 rounded-2xl border border-sand-100/10 bg-ink-900/60 p-5 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <BookOpen size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-500" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search the research library…"
                className="w-full rounded-full border border-sand-100/15 bg-ink-950 py-2.5 pl-10 pr-4 text-sm text-sand-100 placeholder:text-sand-500 focus:border-gold-300/50 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["All", ...RESEARCH_CATEGORIES].map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={cls(
                    "cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    cat === c ? "bg-gold-400 text-ink-950" : "border border-sand-100/15 text-sand-300 hover:text-sand-100",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {docs.map((d, i) => (
              <Reveal key={d.id} delay={(i % 2) * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6 transition-colors hover:border-gold-300/30">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-gold-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                      {d.category}
                    </span>
                    <span className="text-xs text-sand-500">Reliability {d.reliability}/5</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl leading-snug text-sand-50">{d.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-sand-300">{d.description}</p>
                  <dl className="mt-4 space-y-1 border-t border-sand-100/10 pt-3 text-xs text-sand-400">
                    <div><span className="font-semibold text-sand-200">Source:</span> {d.source}</div>
                    <div><span className="font-semibold text-sand-200">Author:</span> {d.author}</div>
                    <div><span className="font-semibold text-sand-200">Date:</span> {d.date}</div>
                    {d.license && <div><span className="font-semibold text-sand-200">License:</span> {d.license}</div>}
                  </dl>
                  {d.url && (
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-gold-300/30 px-4 py-1.5 text-xs font-medium text-gold-200 hover:bg-gold-400/10"
                    >
                      <Download size={12} /> Access reference
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
