import { useDetail } from "./context";
import { CompareSlider } from "../../components/monuments/CompareSlider";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";

const NOTES: Record<string, { current: string; reconstructed: string; reference: string }> = {
  konark: {
    current:
      "The jagamohana and full chariot platform survive, but the sanctum tower above is gone. Weathering, the 17th-century collapse and later salvage have removed most of the upper structure.",
    reconstructed:
      "The tall rekha-deul tower, crowning kalasha, and restored horses are reinstated from drawings, the 1627 description, and Kalinga comparanda — at reduced confidence compared to the verified fabric below.",
    reference:
      "The reconstruction's proportions follow the south-west survey photograph of c. 1890 — captured before major modern conservation — together with Beglar's measured survey (1871–78) and Fergusson's 1876 description. These are among the earliest reliable visual records of the monument's ruins.",
  },
  nalanda: {
    current:
      "The excavated courtyards, the terraced Stupa of Sariputra and the surviving courses of monastery cells stand exposed to the sky. Upper storeys and roofs are gone; rain, vegetation and brick robbery reduced the complex to its foundations.",
    reconstructed:
      "Two-storey monasteries around courtyard shrines, the terraced stupa tower with its harmika and umbrella, lecture halls and the sacred tank are reinstated from excavation plans, Xuanzang's account and brick-monastery comparanda such as Somapura.",
    reference:
      "The reconstruction's layout follows the ASI excavation plans (1915–1937) — which revealed the cell ranges, courtyards, stupa terraces and tank — together with Xuanzang's description (c. 635 CE) of multi-storey buildings and the plans of comparable Pala-period monasteries.",
  },
};

export function ComparePage() {
  const m = useDetail();
  const note = NOTES[m.id] ?? NOTES.konark;
  const currentImage = m.images.find((i) => i.type === "current") ?? m.images[0];

  return (
    <div className="space-y-12">
      <Reveal>
        <SectionHeading
          eyebrow="Before · After"
          title="Current ruins versus probable reconstruction"
          subtitle="Drag the divider to move between the present-day monument and the AI-assisted probable reconstruction. Use the opacity mode to dissolve between them. The reconstruction is an illustrative hypothesis — see the confidence analysis for how well-supported each part is."
        />
      </Reveal>

      <CompareSlider
        currentUrl={currentImage.url}
        currentAlt={currentImage.alt}
        reconstruction={{ type: "artwork", alt: "Illustrative reconstruction", artworkId: m.reconstructionImage }}
      />

      <Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="glass rounded-2xl p-5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-terra-300">Left — Current</div>
            <p className="mt-2 text-sm leading-relaxed text-sand-300">{note.current}</p>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">Right — Reconstructed</div>
            <p className="mt-2 text-sm leading-relaxed text-sand-300">{note.reconstructed}</p>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-sand-400">Honest framing</div>
            <p className="mt-2 text-sm leading-relaxed text-sand-300">
              The illustration is one probable hypothesis. It is explicitly labelled as illustrative and should not be
              treated as an exact record of the original appearance.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-2xl border border-sand-100/10 bg-ink-900/60 p-6">
          <SectionHeading eyebrow="Reference" title="What anchors this view" />
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sand-300">{note.reference}</p>
          <p className="mt-2 text-[11px] text-sand-500">
            Source: public-domain survey photographs and excavation plans via Wikimedia Commons.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
