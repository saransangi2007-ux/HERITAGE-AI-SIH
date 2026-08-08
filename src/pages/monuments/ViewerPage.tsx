import { Camera, ScanLine, Sparkles } from "lucide-react";
import { Viewer3D } from "../../components/three/Viewer3D";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";
import { useDetail } from "./context";

const TITLES: Record<string, { title: string; subtitle: string }> = {
  konark: {
    title: "Walk around the probable chariot",
    subtitle:
      "An interactive, clearly-labelled demo twin of the reconstructed Sun Temple. Switch between Present, Reconstructed and Compare, take a cinematic tour, or tap the gold markers to read the evidence behind each component.",
  },
  nalanda: {
    title: "Walk the courtyards of an ancient university",
    subtitle:
      "An interactive, clearly-labelled demo twin of the Nalanda Mahavihara. Switch between the excavated ruins and the probable reconstructed complex, take a cinematic tour, or tap the gold markers to read the evidence behind each component.",
  },
};

export function ViewerPage() {
  const m = useDetail();
  const copy = TITLES[m.id] ?? TITLES.konark;

  return (
    <div className="space-y-12">
      <Reveal>
        <SectionHeading eyebrow="3D Digital twin" title={copy.title} subtitle={copy.subtitle} />
      </Reveal>

      <Reveal>
        <Viewer3D monumentId={m.id} />
      </Reveal>

      <Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-400">
              <Sparkles size={14} /> This prototype
            </div>
            <p className="mt-2 text-sm leading-relaxed text-sand-300">
              The twin is a procedural model built in Three.js to demonstrate the interaction model and annotation
              system. It is <strong>not</strong> measured photogrammetry and is labelled as a demo.
            </p>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-400">
              <ScanLine size={14} /> Production twin
            </div>
            <p className="mt-2 text-sm leading-relaxed text-sand-300">
              Drone and ground photogrammetry of the surviving fabric, merged with the evidence-constrained AI
              reconstruction, will produce a dimensionally faithful GLTF/GLB twin — then AR and VR experiences.
            </p>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-400">
              <Camera size={14} /> Future sensing
            </div>
            <p className="mt-2 text-sm leading-relaxed text-sand-300">
              NeRF and 3D Gaussian Splatting can reconstruct dense surface detail from tourist photographs collected
              under open data agreements — feeding both the twin and damage monitoring.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-2xl border border-gold-300/20 bg-gold-400/5 p-6">
          <h3 className="font-serif text-xl text-sand-50">Roadmap from demo to digital twin</h3>
          <ol className="mt-4 space-y-2 text-sm text-sand-300">
            <li><span className="font-semibold text-gold-300">1.</span> Photogrammetric capture of the surviving structure</li>
            <li><span className="font-semibold text-gold-300">2.</span> Alignment of the 2D reconstruction with 3D point clouds</li>
            <li><span className="font-semibold text-gold-300">3.</span> Evidence-weighted meshing of reconstructed components</li>
            <li><span className="font-semibold text-gold-300">4.</span> AR overlay on the physical monument (Phase 5)</li>
            <li><span className="font-semibold text-gold-300">5.</span> VR heritage museum walk-through (Phase 6)</li>
          </ol>
        </div>
      </Reveal>
    </div>
  );
}
