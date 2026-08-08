import { ArrowDown, Database, FlaskConical } from "lucide-react";
import type { MonumentDetail } from "../../lib/types";

export function PipelineDiagram({ pipeline }: { pipeline: MonumentDetail["pipelineSteps"] }) {
  return (
    <div className="space-y-0">
      <div className="mb-5 flex items-center gap-2 rounded-xl border border-terra-400/30 bg-terra-500/10 px-4 py-3 text-xs text-terra-300">
        <FlaskConical size={14} />
        Prototype pipeline — steps are demonstrated with prepared results and a mock backend. The architecture is
        designed so real computer-vision and diffusion models can replace each step.
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {pipeline.map((step, i) => (
          <div key={step.label} className="relative flex gap-4">
            {i < pipeline.length - 1 && (
              <div className="absolute -bottom-5 left-6 z-10 hidden h-5 w-px bg-gradient-to-b from-gold-400/50 to-transparent md:block" />
            )}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-300/30 bg-gold-400/10 font-serif text-lg text-gold-300">
              {i + 1}
            </div>
            <div className="flex-1 rounded-xl border border-sand-100/10 bg-ink-900/70 p-4">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold text-sand-50">{step.label}</h4>
                {i === 0 && <Database size={13} className="text-gold-400" />}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-sand-400">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-gold-300/25 bg-gradient-to-r from-gold-400/10 to-transparent px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-400 text-ink-950">
          <ArrowDown size={18} />
        </div>
        <div>
          <div className="text-sm font-semibold text-sand-50">Probable 2D/3D reconstruction + per-component confidence</div>
          <div className="text-xs text-sand-400">
            Every output is labelled with evidence, classification and confidence — never presented as historical fact.
          </div>
        </div>
      </div>
    </div>
  );
}
