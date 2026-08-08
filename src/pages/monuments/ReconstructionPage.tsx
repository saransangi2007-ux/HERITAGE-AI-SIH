import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical, Layers } from "lucide-react";
import { useDetail } from "./context";
import { ReconstructionArtwork } from "../../components/monuments/ReconstructionArtwork";
import { PipelineDiagram } from "../../components/monuments/PipelineDiagram";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";

const INTRO: Record<string, string> = {
  konark:
    "The engine treats reconstruction as an evidence-constrained problem. It does not invent freely: each generated component is anchored to surviving masonry, archival photographs, survey drawings, inscriptions and the architectural grammar of comparable Kalinga temples.",
  nalanda:
    "The engine treats reconstruction as an evidence-constrained problem. It does not invent freely: each generated component is anchored to the excavated brick plan, terracotta and sculpture finds, the accounts of Xuanzang, and the grammar of comparable Pala-period brick monasteries such as Somapura Mahavihara.",
};

const HONESTY: Record<string, string> = {
  konark:
    "The 2D illustration and 3D twin are prepared demonstration assets, and the confidence scores are sample values for this prototype. In production, scores would be recomputed from evidence strength, and every reconstruction would pass archaeological validation before publication. We never claim AI output is historically certain.",
  nalanda:
    "The illustration and 3D twin propose a probable overall form for parts of the site that survive only as foundations — upper storeys and roofs in particular. Scores are sample prototype values; in production they would be recomputed from evidence strength and pass archaeological validation before publication.",
};

export function ReconstructionPage() {
  const m = useDetail();
  const intro = INTRO[m.id] ?? INTRO.konark;
  const honesty = HONESTY[m.id] ?? HONESTY.konark;

  return (
    <div className="space-y-14">
      <section className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-sand-100/10">
            <div className="aspect-[4/3]">
              <ReconstructionArtwork id={m.reconstructionImage} />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col justify-center">
            <SectionHeading
              eyebrow="AI Reconstruction Engine"
              title="How the probable original form is derived"
            />
            <p className="mt-4 text-sm leading-relaxed text-sand-300">{intro}</p>
            <p className="mt-3 text-sm leading-relaxed text-sand-300">
              What is lost is proposed as a{" "}
              <strong className="text-sand-100">probable hypothesis</strong> with an explicit confidence score — never
              presented as historical certainty.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              {[
                { k: "Verified", v: "directly supported by surviving evidence", c: "text-verified" },
                { k: "Inferred", v: "built from patterns and comparanda", c: "text-inferred" },
                { k: "Speculative", v: "hypothesis where evidence is thin", c: "text-speculative" },
              ].map((r) => (
                <div key={r.k} className="flex items-center gap-3">
                  <span className={`w-24 shrink-0 font-semibold ${r.c}`}>{r.k}</span>
                  <span className="text-sand-400">{r.v}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="compare"
                className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-ink-950 hover:bg-gold-300"
              >
                Compare current vs reconstructed <ArrowRight size={15} />
              </Link>
              <Link
                to="confidence"
                className="inline-flex items-center gap-2 rounded-full border border-sand-100/20 px-6 py-3 text-sm text-sand-200 hover:border-gold-300/50"
              >
                <Layers size={15} /> Component confidence
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section>
        <SectionHeading
          eyebrow="Pipeline"
          title="The reconstruction pipeline"
          subtitle="A ten-stage evidence-aware pipeline. In this prototype the stages are demonstrated with prepared results and mock processing; real computer-vision and generative models plug into the same architecture."
        />
        <div className="mt-8">
          <PipelineDiagram pipeline={m.pipelineSteps} />
        </div>
      </section>

      <section className="rounded-2xl border border-gold-300/20 bg-gradient-to-br from-gold-400/10 to-transparent p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              <FlaskConical size={14} /> Prototype honesty
            </div>
            <h3 className="mt-2 font-serif text-2xl text-sand-50">
              What is real, and what is demonstrated
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-sand-300">{honesty}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
              <Layers size={20} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
