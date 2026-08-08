import { Link } from "react-router-dom";
import { ArrowRight, Landmark, MapPin } from "lucide-react";
import { useDetail } from "./context";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Img } from "../../components/ui/Img";
import { Reveal } from "../../components/ui/Reveal";
import { Ring } from "../../components/ui/Ring";
import { EVIDENCE_LEVEL_META } from "../../lib/data/konark";

const HIGHLIGHT: Record<string, { title: string; body: string }> = {
  konark: {
    title: "From ruins back to the chariot of the Sun God",
    body: "The AI pipeline assembles surviving fabric, 19th-century photographs, survey drawings, inscriptions and comparable Kalinga temples into a probable reconstruction. Every component carries a confidence score and a Verified / Inferred / Speculative classification.",
  },
  nalanda: {
    title: "From excavated foundations back to the great university",
    body: "The AI pipeline assembles the excavated brick plan, sculpture and terracotta finds, the accounts of Xuanzang, and comparable Pala-period monasteries into a probable reconstruction. Every component carries a confidence score and a Verified / Inferred / Speculative classification.",
  },
};

const LOCATION: Record<string, { heading: string; body: string; coords: string; points: string[] }> = {
  konark: {
    heading: "Konark, Puri district, Odisha",
    body: "The temple stands on the Bay of Bengal coast, about 65 km from Bhubaneswar. Coastal salinity and monsoon weather have been major agents of decay — part of why the AI reconstruction distinguishes clearly between verified fabric and inference.",
    coords: "Coordinates: 19.8876° N, 86.0945° E",
    points: [
      "Archaeological Survey of India protection",
      "UNESCO World Heritage Site since 1984",
      "Entrance by ticketed visit; museum on site",
      "Visited by over 2 million people annually",
    ],
  },
  nalanda: {
    heading: "Nalanda, Nalanda district, Bihar",
    body: "The site lies about 90 km south-east of Patna. Monsoon rains, vegetation growth and centuries of brick robbery removed the upper structures — which is why the AI reconstruction marks lost storeys as Inferred or Speculative rather than Verified.",
    coords: "Coordinates: 25.1356° N, 85.4440° E",
    points: [
      "Archaeological Survey of India protection",
      "UNESCO World Heritage Site since 2016",
      "Nalanda Archaeological Museum on site",
      "Excavated by ASI from 1915 to 1937",
    ],
  },
};

export function Overview() {
  const m = useDetail();
  const highlight = HIGHLIGHT[m.id] ?? HIGHLIGHT.konark;
  const location = LOCATION[m.id] ?? LOCATION.konark;

  const avgConfidence = Math.round(
    m.components.reduce((s, c) => s + c.confidence, 0) / m.components.length,
  );
  const verifiedCount = m.components.filter((c) => c.evidenceLevel === "Verified").length;

  return (
    <div className="space-y-14">
      {/* intro */}
      <section className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <SectionHeading eyebrow="The monument" title={m.shortDescription} />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-sand-300">{m.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="reconstruction"
              className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-ink-950 hover:bg-gold-300"
            >
              View the reconstruction <ArrowRight size={15} />
            </Link>
            <Link
              to="compare"
              className="inline-flex items-center gap-2 rounded-full border border-sand-100/20 px-6 py-3 text-sm text-sand-200 hover:border-gold-300/50"
            >
              Compare current vs reconstructed
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Mean reconstruction confidence", value: `${avgConfidence}%`, tone: EVIDENCE_LEVEL_META.Inferred.color },
              { label: "Verified components", value: `${verifiedCount}`, tone: "#2f9e62" },
              { label: "Evidence records", value: `${m.evidence.length}`, tone: "#d2ac53" },
              { label: "3D digital twin", value: "Live", tone: "#e0a184" },
            ].map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4">
                <div className="font-serif text-3xl" style={{ color: s.tone }}>
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-sand-400">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* fact sheet */}
      <section>
        <SectionHeading eyebrow="Heritage record" title="At a glance" />
        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-sand-100/10 bg-sand-100/10 sm:grid-cols-2 lg:grid-cols-5">
          {m.facts.map((f, i) => (
            <div key={f.label} className={`bg-ink-900 p-5 ${i < 5 ? "" : "sm:col-span-2 lg:col-span-1"}`}>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-400">{f.label}</div>
              <div className="mt-1.5 text-sm font-medium leading-snug text-sand-100">{f.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* reconstruction highlight */}
      <section className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col justify-center">
            <SectionHeading
              eyebrow="Probable reconstruction"
              title={highlight.title}
            />
            <p className="mt-4 text-sm leading-relaxed text-sand-300">{highlight.body}</p>
            <div className="mt-5 flex items-center gap-5">
              <Ring value={avgConfidence} size={96} stroke={8} label="mean" />
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-verified" /> Verified: surviving fabric
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-inferred" /> Inferred: pattern-based
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-speculative" /> Speculative: hypothesis
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Link to="compare" className="group block">
            <div className="relative overflow-hidden rounded-2xl border border-sand-100/10">
              <Img src={m.images.find((i) => i.type === "current")?.url ?? m.image} alt={m.name} className="aspect-[4/3]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="text-sm font-medium text-sand-100">Tap to compare with the reconstruction</div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-400 text-ink-950 transition-transform group-hover:translate-x-1">
                  <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* gallery */}
      <section>
        <SectionHeading eyebrow="Gallery" title="Current condition & historical imagery" />
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {m.images.map((img) => (
            <figure key={img.id} className="group overflow-hidden rounded-2xl border border-sand-100/10 bg-ink-900">
              <div className="aspect-[4/3] overflow-hidden">
                <Img
                  src={img.url}
                  alt={img.alt}
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                  fallbackLabel={img.alt}
                />
              </div>
              <figcaption className="p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-gold-400">
                  {img.type} · {img.period}
                </div>
                <div className="mt-1 line-clamp-2 text-xs text-sand-300">{img.caption}</div>
                <div className="mt-1 text-[10px] text-sand-500">{img.credit}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* location */}
      <section className="grid gap-6 rounded-2xl border border-sand-100/10 bg-ink-900/60 p-6 md:grid-cols-[1fr_1.2fr] md:p-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            <MapPin size={14} /> Location
          </div>
          <h3 className="mt-3 font-serif text-3xl text-sand-50">{location.heading}</h3>
          <p className="mt-3 text-sm leading-relaxed text-sand-300">{location.body}</p>
          <div className="mt-4 flex items-center gap-2 text-sm text-sand-400">
            <Landmark size={15} className="text-gold-400" />
            {location.coords}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {location.points.map((t) => (
            <div key={t} className="glass rounded-xl p-4 text-sm text-sand-300">
              {t}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
