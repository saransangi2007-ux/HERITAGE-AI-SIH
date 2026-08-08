import { lazy, Suspense, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  BrainCircuit,
  Building2,
  ChartPie,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  History,
  ImageIcon,
  Landmark,
  Library,
  MapPin,
  Play,
  Scale,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { MONUMENTS } from "../lib/data/monuments";
import { KONARK } from "../lib/data/konark";
import { NALANDA } from "../lib/data/nalanda";
import { RESEARCH_DOCS } from "../lib/data/research";
import { Img } from "../components/ui/Img";
import { SectionHeading, Eyebrow } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { Button } from "../components/ui/Button";
import { ReconstructionArtwork } from "../components/monuments/ReconstructionArtwork";
import { IndiaMap } from "../components/map/IndiaMap";
import { HeritageGuide } from "../components/chat/HeritageGuide";

const Viewer3D = lazy(() =>
  import("../components/three/Viewer3D").then((m) => ({ default: m.Viewer3D })),
);

const FEATURES = [
  {
    icon: BrainCircuit,
    title: "AI Reconstruction",
    desc: "Evidence-constrained generative reconstruction of damaged and missing architectural elements.",
  },
  {
    icon: Box,
    title: "3D Digital Twins",
    desc: "Interactive models that let anyone walk around a probable original form of the monument.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-Based Prediction",
    desc: "Every claim is anchored to photos, drawings, inscriptions and comparable structures — never free invention.",
  },
  {
    icon: History,
    title: "Historical Timeline",
    desc: "Centuries of construction, collapse, documentation and conservation, traced with sources.",
  },
  {
    icon: ChartPie,
    title: "Confidence Analysis",
    desc: "Per-component probability scores distinguish what is verified from what is merely hypothesised.",
  },
  {
    icon: Library,
    title: "Digital Heritage Preservation",
    desc: "A growing national repository that preserves lost monuments as open, structured digital records.",
  },
];

const WORKFLOW = [
  { step: "01", title: "Present monument", desc: "Photographed and surveyed in its current damaged state.", icon: Building2 },
  { step: "02", title: "Historical evidence", desc: "Photos, plans, inscriptions, accounts and excavation records are gathered.", icon: ScanSearch },
  { step: "03", title: "AI analysis", desc: "Structure detection and architectural pattern analysis identify losses.", icon: BrainCircuit },
  { step: "04", title: "Probable reconstruction", desc: "Missing portions are regenerated under evidence constraints.", icon: ImageIcon },
  { step: "05", title: "Confidence + 3D", desc: "Components are scored and published inside an interactive digital twin.", icon: Box },
  { step: "06", title: "Validation & publication", desc: "Archaeological review confirms or rejects each hypothesis before release.", icon: Scale },
];

const USERS = [
  "Archaeologists",
  "Conservation departments",
  "Researchers",
  "Government heritage bodies",
  "Museums",
  "Students & teachers",
  "Historians",
  "Tourists",
];

const CLASSIFICATIONS = [
  {
    lvl: "Verified",
    color: "#2f9e62",
    desc: "Supported directly by surviving fabric and archaeological or historical evidence.",
    ex: "Konark's 24 chariot wheels — 96% · Nalanda's courtyards — 91%",
  },
  {
    lvl: "Inferred",
    color: "#c98a2b",
    desc: "Reconstructed from architectural patterns, comparanda and related evidence.",
    ex: "Konark's sanctum tower — 62% · Nalanda's Stupa of Sariputra — 78%",
  },
  {
    lvl: "Speculative",
    color: "#c0563c",
    desc: "AI interpretation where sufficient evidence does not exist — hypothesis only.",
    ex: "Konark's lost sculptures — 52% · Nalanda's upper storeys — 58%",
  },
];

const avg = (list: { confidence: number }[]) =>
  Math.round(list.reduce((s, c) => s + c.confidence, 0) / list.length);

export function Home() {
  const konark = MONUMENTS.find((m) => m.id === "konark")!;
  const nalanda = MONUMENTS.find((m) => m.id === "nalanda")!;
  const konarkConf = avg(KONARK.components);
  const nalandaConf = avg(NALANDA.components);

  const [twinId, setTwinId] = useState<"konark" | "nalanda">("konark");
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (dir: 1 | -1) => {
    sliderRef.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  const dragState = useRef<{ startX: number; scrollLeft: number; down: boolean }>({ startX: 0, scrollLeft: 0, down: false });

  const featured = [
    {
      id: konark.id,
      name: konark.name,
      image: konark.image,
      meta: `${konark.century} · ${konark.dynasty} · ${konark.state}`,
      status: "Live reconstruction",
      stats: [
        { v: `${KONARK.components.length}`, l: "Components" },
        { v: `${KONARK.evidence.length}`, l: "Evidence records" },
        { v: `${konarkConf}%`, l: "Mean confidence" },
      ],
      imageAlt: "Sun Temple, Konark — current state",
    },
    {
      id: nalanda.id,
      name: nalanda.name,
      image: nalanda.image,
      meta: `${nalanda.century} · ${nalanda.dynasty} · ${nalanda.state}`,
      status: "Live reconstruction",
      stats: [
        { v: `${NALANDA.components.length}`, l: "Components" },
        { v: `${NALANDA.evidence.length}`, l: "Evidence records" },
        { v: `${nalandaConf}%`, l: "Mean confidence" },
      ],
      imageAlt: "Nalanda Mahavihara — excavated ruins",
    },
  ];

  return (
    <div>
      {/* ============ 1 · CINEMATIC HERO ============ */}
      <section className="relative flex min-h-[94vh] items-center overflow-hidden">
        <Img src={konark.image} alt="Sun Temple, Konark in its current state" className="absolute inset-0" eager />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />

        {/* floating reconstruction panel */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-6 top-1/2 hidden w-[36%] -translate-y-1/2 lg:block"
        >
          <div className="pointer-events-none relative overflow-hidden rounded-2xl border border-gold-300/30 shadow-[0_40px_120px_-40px_rgba(189,147,55,0.6)]">
            <div className="aspect-[16/10]">
              <ReconstructionArtwork id="artwork:konark-reconstruction" label={false} />
            </div>
            <div className="absolute left-3 top-3 rounded-full bg-ink-950/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-200 backdrop-blur">
              Probable reconstruction
            </div>
            <div className="absolute bottom-3 right-3 rounded-full bg-ink-950/70 px-3 py-1 text-[10px] text-sand-200 backdrop-blur">
              Mean confidence {konarkConf}%
            </div>
          </div>
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 pt-32 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-200">
              <Landmark size={13} /> SIH 2026 · HeritageAI
            </div>
            <h1 className="font-serif text-5xl leading-[1.05] text-sand-50 md:text-7xl">
              Rebuilding History Through{" "}
              <span className="text-gold-gradient">Artificial Intelligence</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-sand-200 md:text-lg">
              Experience how India's damaged and lost monuments may have appeared centuries ago through
              evidence-based AI reconstruction and immersive 3D technology — starting with the
              Sun Temple at Konark and the Nalanda Mahavihara.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/monuments">
                <Button size="lg" variant="gold">
                  Explore Heritage <ArrowRight size={17} />
                </Button>
              </Link>
              <Link to="/monuments/konark/reconstruction">
                <Button size="lg" variant="outline">
                  <Play size={16} /> Experience Reconstruction
                </Button>
              </Link>
            </div>

            {/* live monument chips */}
            <div className="mt-9 flex flex-wrap gap-2.5">
              {featured.map((f) => (
                <Link
                  key={f.id}
                  to={`/monuments/${f.id}`}
                  className="group flex items-center gap-2.5 rounded-full border border-sand-100/15 bg-ink-950/60 py-1.5 pl-1.5 pr-4 text-xs text-sand-200 backdrop-blur transition hover:border-gold-300/50"
                >
                  <Img src={f.image} alt="" className="h-7 w-7 rounded-full object-cover" />
                  <span className="font-medium group-hover:text-gold-200">{f.name}</span>
                  <span className="flex items-center gap-1 rounded-full bg-verified/15 px-2 py-0.5 text-[10px] font-semibold text-verified">
                    <span className="h-1 w-1 rounded-full bg-verified" /> Live
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-sand-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-verified" /> Verified by evidence
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-inferred" /> Inferred from patterns
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-speculative" /> Speculative — labelled clearly
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
        >
          <ChevronRight size={22} className="rotate-90 animate-bounce text-gold-400" />
        </motion.div>
      </section>

      {/* ============ 2 · SEE HISTORY RECONSTRUCTED (draggable slider) ============ */}
      <section className="border-t border-sand-100/10 bg-ink-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <SectionHeading
                eyebrow="Featured reconstructions"
                title="See history reconstructed"
                subtitle="Drag the carousel (or use the arrows) to move between the monuments we have rebuilt as evidence-aware hypotheses."
              />
            </Reveal>
            <div className="flex gap-2">
              <button
                onClick={() => scrollSlider(-1)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sand-100/15 bg-ink-950/60 text-sand-200 hover:border-gold-300/50 hover:text-gold-200"
                aria-label="Scroll left"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => scrollSlider(1)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sand-100/15 bg-ink-950/60 text-sand-200 hover:border-gold-300/50 hover:text-gold-200"
                aria-label="Scroll right"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:thin]"
            style={{ cursor: "grab" }}
            onPointerDown={(e) => {
              const el = sliderRef.current;
              if (!el) return;
              dragState.current = { startX: e.clientX, scrollLeft: el.scrollLeft, down: true };
            }}
            onPointerMove={(e) => {
              if (!dragState.current.down || !sliderRef.current) return;
              sliderRef.current.scrollLeft = dragState.current.scrollLeft - (e.clientX - dragState.current.startX);
            }}
            onPointerUp={() => (dragState.current.down = false)}
            onPointerLeave={() => (dragState.current.down = false)}
          >
            {featured.map((f) => (
              <div
                key={f.id}
                className="group w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-sand-100/10 bg-ink-900 transition-colors hover:border-gold-300/40 md:w-[400px]"
              >
                <Link to={`/monuments/${f.id}`} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Img src={f.image} alt={f.imageAlt} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-gold-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink-950">
                      {f.status}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-2xl text-sand-50">{f.name}</h3>
                    <div className="mt-1 text-xs text-sand-400">{f.meta}</div>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {f.stats.map((s) => (
                        <div key={s.l} className="rounded-lg border border-sand-100/10 bg-ink-950/50 p-2.5 text-center">
                          <div className="font-serif text-xl text-gold-300">{s.v}</div>
                          <div className="mt-0.5 text-[10px] text-sand-400">{s.l}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link
                        to={`/monuments/${f.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-xs font-semibold text-ink-950 hover:bg-gold-300"
                      >
                        Enter reconstruction <ArrowRight size={13} />
                      </Link>
                      <Link
                        to={`/monuments/${f.id}/3d`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-sand-100/20 px-4 py-2 text-xs text-sand-200 hover:border-gold-300/50"
                      >
                        <Box size={13} /> 3D twin
                      </Link>
                    </div>
                  </div>
                </Link>
              </div>
            ))}

            {/* roadmap card */}
            <div className="relative w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-dashed border-sand-100/20 bg-ink-900/40 p-6 md:w-[400px]">
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <Landmark size={30} className="text-gold-400/50" />
                <h3 className="mt-4 font-serif text-2xl text-sand-100">And more coming soon</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-sand-400">
                  Khajuraho, Hampi, Thanjavur, Rani ki Vav, Ellora, Sanchi and more are queued for the
                  reconstruction pipeline.
                </p>
                <Link
                  to="/monuments"
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-sand-100/20 px-5 py-2 text-xs text-sand-200 hover:border-gold-300/50 hover:text-gold-200"
                >
                  View the full catalogue <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 3 · HOW IT WORKS ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="How it works"
              title="A six-step, evidence-constrained pipeline"
              subtitle="From the present-day monument to a transparent, archaeologically-informed probable reconstruction."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {WORKFLOW.map((j, i) => (
              <Reveal key={j.step} delay={i * 0.07}>
                <div className="group relative h-full rounded-2xl border border-sand-100/10 bg-ink-900 p-5 transition-colors hover:border-gold-300/40">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-gold-400/40 transition-colors group-hover:text-gold-400">
                      {j.step}
                    </span>
                    <j.icon size={18} className="text-gold-300" />
                  </div>
                  <h3 className="mt-3 font-serif text-lg leading-snug text-sand-50">{j.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-sand-400">{j.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 4 · FEATURES ============ */}
      <section className="border-y border-sand-100/10 bg-ink-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Platform capabilities"
              title="A digital museum of possible history"
              subtitle="Six capabilities combine to preserve, visualise and explain India's heritage."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.07}>
                <div className="group h-full rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6 transition-all hover:-translate-y-1 hover:border-gold-300/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-400/12 text-gold-300 ring-1 ring-gold-300/25 transition group-hover:bg-gold-400/20">
                    <f.icon size={20} />
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-sand-50">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand-400">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5 · EVIDENCE & CONFIDENCE ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Evidence & confidence"
              title="AI does not decide history. Evidence does."
              subtitle="Every reconstructed component is scored and classified — and the uncertainty is always shown, never hidden."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {CLASSIFICATIONS.map((c, i) => (
              <Reveal key={c.lvl} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ background: c.color, boxShadow: `0 0 12px ${c.color}` }} />
                    <h3 className="font-serif text-2xl" style={{ color: c.color }}>
                      {c.lvl}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-sand-300">{c.desc}</p>
                  <div className="mt-4 inline-flex rounded-full bg-sand-100/5 px-3 py-1 text-xs text-sand-400">{c.ex}</div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* principle banner */}
          <Reveal delay={0.1}>
            <div className="relative mt-10 overflow-hidden rounded-3xl border border-gold-300/25 p-8 md:p-12">
              <div className="absolute inset-0 hero-panel" />
              <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
                <div>
                  <Eyebrow>The honesty principle</Eyebrow>
                  <h3 className="mt-3 font-serif text-3xl leading-tight text-sand-50 md:text-4xl">
                    We are not rewriting history. We are visualising possible history — with the uncertainty shown.
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-sand-300">
                    The reconstruction is a <strong className="text-sand-100">hypothesis anchored to evidence</strong>,
                    not a claim of exact historical truth. Each component carries a confidence score and a clear
                    Verified / Inferred / Speculative classification, and the reconstruction never exceeds what the
                    evidence can support.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to="/monuments/konark/confidence">
                      <Button>Explore component confidence</Button>
                    </Link>
                    <Link to="/monuments/konark/evidence">
                      <Button variant="outline">
                        <Scale size={15} /> Browse the evidence
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { v: `${konarkConf}%`, l: "Konark mean confidence" },
                    { v: `${nalandaConf}%`, l: "Nalanda mean confidence" },
                    { v: `${KONARK.evidence.length + NALANDA.evidence.length}`, l: "Evidence records across both" },
                    { v: `${KONARK.components.length + NALANDA.components.length}`, l: "Reconstructed components" },
                  ].map((s) => (
                    <div key={s.l} className="glass rounded-2xl p-5 text-center">
                      <div className="font-serif text-3xl text-gold-300">{s.v}</div>
                      <div className="mt-1 text-xs text-sand-400">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 6 · TIMELINE PREVIEW ============ */}
      <section className="border-y border-sand-100/10 bg-ink-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <SectionHeading
                eyebrow="Historical timelines"
                title="Centuries traced with sources"
                subtitle="Every monument carries a sourced timeline — from construction through collapse to conservation. A preview below."
              />
            </Reveal>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {[
              { m: KONARK, name: "Konark", color: "text-gold-300", link: "/monuments/konark/timeline" },
              { m: NALANDA, name: "Nalanda", color: "text-terra-300", link: "/monuments/nalanda/timeline" },
            ].map(({ m, name, color, link }) => (
              <Reveal key={name}>
                <div className="rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-sand-50">{name}</h3>
                    <Link to={link} className="flex items-center gap-1 text-xs text-gold-300 hover:text-gold-200">
                      Full timeline <ArrowRight size={13} />
                    </Link>
                  </div>
                  <div className="mt-5 space-y-4">
                    {m.timeline.slice(0, 4).map((e) => (
                      <div key={e.id} className="relative flex gap-4">
                        <div className="flex flex-col items-center">
                          <span className={`mt-1 h-2 w-2 rounded-full bg-gold-400`} />
                          <span className="w-px flex-1 bg-sand-100/10" />
                        </div>
                        <div className="pb-1">
                          <div className={`text-[11px] font-semibold uppercase tracking-wider ${color}`}>{e.period}</div>
                          <div className="mt-0.5 text-sm font-medium text-sand-100">{e.title}</div>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-sand-400">{e.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 7 · 3D TWIN PREVIEW ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <SectionHeading
                eyebrow="3D digital twins"
                title="Walk the probable past, live"
                subtitle="Interactive procedural twins built in Three.js. Switch monuments, then take a cinematic tour or tap the gold markers to read the evidence behind each component."
              />
            </Reveal>
            <div className="flex items-center gap-2 rounded-full border border-sand-100/15 bg-ink-950/60 p-1">
              {featured.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setTwinId(f.id as "konark" | "nalanda")}
                  className={
                    "cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors " +
                    (twinId === f.id ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:text-sand-100")
                  }
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <Suspense
                fallback={
                  <div className="flex h-[560px] items-center justify-center rounded-2xl border border-sand-100/10">
                    <div className="skeleton-line h-full w-full rounded-2xl" />
                  </div>
                }
              >
                <Viewer3D monumentId={twinId} />
              </Suspense>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-sand-500">
                Prototype procedural twins — clearly labelled as demonstrations, replaceable by photogrammetry, NeRF or Gaussian Splatting.
              </p>
              <Link
                to={`/monuments/${twinId}/3d`}
                className="inline-flex items-center gap-1.5 rounded-full border border-sand-100/20 px-5 py-2 text-xs text-sand-200 hover:border-gold-300/50"
              >
                Open in full screen <ArrowRight size={13} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 8 · AI GUIDE PREVIEW ============ */}
      <section className="border-y border-sand-100/10 bg-ink-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <div className="flex h-full flex-col justify-center">
                <Eyebrow>AI Heritage Guide</Eyebrow>
                <h2 className="mt-3 font-serif text-4xl leading-tight text-sand-50 md:text-5xl">
                  Ask the monument — and hear only what the evidence says
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-sand-300">
                  A knowledge-based guide over the curated heritage dataset for Konark and Nalanda. It will not invent
                  historical claims: when evidence is insufficient, it says so — and every answer can cite its source.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-sand-300">
                  {[
                    "Who built it, when, and in what style?",
                    "Why is the monument damaged today?",
                    "How did the AI reconstruct the lost portions?",
                    "What does an 82% confidence score mean?",
                  ].map((q) => (
                    <li key={q} className="flex items-start gap-2">
                      <Sparkles size={15} className="mt-0.5 shrink-0 text-gold-400" /> “{q}”
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Link to="/guide">
                    <Button size="lg" variant="outline">
                      Open the Heritage Guide <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <HeritageGuide />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ 9 · MAP PREVIEW ============ */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <SectionHeading
                eyebrow="Heritage network"
                title="A national digital heritage map"
                subtitle="Gold markers are fully reconstructed; stone markers are queued for the national repository."
              />
            </Reveal>
            <Link to="/map" className="flex items-center gap-1.5 text-sm text-gold-300 hover:text-gold-200">
              <MapPin size={14} /> Open the full map <ArrowRight size={14} />
            </Link>
          </div>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <IndiaMap monuments={MONUMENTS} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 10 · RESEARCH ============ */}
      <section className="border-y border-sand-100/10 bg-ink-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <SectionHeading
                eyebrow="Research library"
                title="Open, sourced documentation"
                subtitle="Every reconstruction is underpinned by legitimate open and public-domain sources."
              />
            </Reveal>
            <Link to="/research" className="flex items-center gap-1.5 text-sm text-gold-300 hover:text-gold-200">
              Browse the library <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {RESEARCH_DOCS.slice(0, 3).map((d, i) => (
              <Reveal key={d.id} delay={i * 0.07}>
                <div className="group flex h-full flex-col rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6 transition-colors hover:border-gold-300/40">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                    <Library size={13} /> {d.category}
                  </div>
                  <h3 className="mt-3 font-serif text-xl leading-snug text-sand-50">{d.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-sand-400">{d.description}</p>
                  <div className="mt-auto pt-4 text-xs text-sand-500">
                    {d.author} · {d.date}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 11 · USERS ============ */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <Users size={22} className="text-gold-400" />
                <h3 className="font-serif text-2xl text-sand-50">Built for the heritage community</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {USERS.map((u) => (
                  <span key={u} className="rounded-full border border-sand-100/15 bg-ink-950/60 px-3.5 py-1.5 text-xs text-sand-300">
                    {u}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 12 · CTA ============ */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-gold-300/25 p-8 md:p-14">
              <div className="absolute inset-0 hero-panel" />
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  <Clapperboard size={14} /> Try it now
                </div>
                <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight text-sand-50 md:text-5xl">
                  Step into two monuments reimagined — and help preserve a thousand more
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-sand-300">
                  Konark and Nalanda are the fully implemented demonstrations. The platform is architected for a
                  national digital heritage repository where any monument can enter the reconstruction pipeline.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/monuments">
                    <Button size="lg" variant="gold">Explore Heritage</Button>
                  </Link>
                  <Link to="/monuments/nalanda/3d">
                    <Button size="lg" variant="outline">
                      <Box size={16} /> Try the Nalanda 3D twin
                    </Button>
                  </Link>
                </div>
                <p className="mt-6 max-w-xl text-xs leading-relaxed text-sand-500">{KONARK.disclaimer}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
