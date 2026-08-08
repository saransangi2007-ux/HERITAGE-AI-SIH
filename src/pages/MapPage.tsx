import { MONUMENTS } from "../lib/data/monuments";
import { IndiaMap } from "../components/map/IndiaMap";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";

export function MapPage() {
  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Heritage map"
            title="India's heritage network"
            subtitle="A stylised map of the sample monument catalogue, positioned by geographic coordinates. Select a marker to inspect era, condition and reconstruction status."
          />
        </Reveal>

        <div className="mt-10">
          <Reveal>
            <IndiaMap monuments={MONUMENTS} />
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-8 rounded-2xl border border-sand-100/10 bg-ink-900/60 p-6 text-sm leading-relaxed text-sand-300">
            <span className="font-semibold text-sand-100">Production note:</span> the map will later render the full
            national heritage register on an interactive GIS layer (PostGIS). This prototype ships twelve sample
            monuments, each tagged with full metadata, ready to be replaced by the open government heritage dataset.
          </div>
        </Reveal>
      </div>
    </div>
  );
}
