import { Link } from "react-router-dom";
import {
  ArrowRight,
  Box,
  BrainCircuit,
  Camera,
  Database,
  GitBranch,
  Landmark,
  LineChart,
  Network,
  ScanSearch,
  Sparkles,
  Users,
  Building2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";

const TECH = {
  frontend: [
    "React 19 + TypeScript",
    "Vite + Tailwind CSS v4",
    "Framer Motion animations",
    "Three.js + React Three Fiber",
    "Lucide icons",
  ],
  backend: [
    "FastAPI (planned REST layer)",
    "Modular mock service layer today",
    "Supabase/Firebase Auth",
    "PostgreSQL → PostGIS (GIS)",
  ],
  ai: [
    "OpenCV, PyTorch, diffusion models",
    "Damage detection & inpainting",
    "Photogrammetry / NeRF / Gaussian Splatting",
    "RAG over heritage documents",
  ],
};

const ROADMAP = [
  { icon: Database, title: "National Digital Heritage Repository", desc: "Structured, attributed records for every monument." },
  { icon: ScanSearch, title: "Automated Damage Detection", desc: "CV compares imagery over time to flag deterioration." },
  { icon: BrainCircuit, title: "Evidence-Aware AI Reconstruction", desc: "Real generative models constrained by evidence." },
  { icon: Box, title: "Advanced 3D Digital Twins", desc: "Photogrammetric, dimensionally faithful twins." },
  { icon: Camera, title: "AR Heritage Mode", desc: "Point a phone at ruins; the probable structure appears over them." },
  { icon: Sparkles, title: "VR Heritage Museum", desc: "Walk through reconstructed monuments in virtual reality." },
  { icon: Users, title: "Researcher Collaboration", desc: "Alternative reconstructions and validated evidence." },
  { icon: LineChart, title: "Structural Damage Monitoring", desc: "Time-series comparison for conservation teams." },
  { icon: ShieldCheck, title: "Conservation Decision Support", desc: "Prioritise expert inspection of at-risk regions." },
  { icon: Network, title: "National Heritage Digital Twin Network", desc: "A unified digital preservation platform for India." },
];

const SIH_VALUE = [
  { icon: Landmark, title: "Heritage Preservation", desc: "Digitally preserve structures before further deterioration." },
  { icon: GraduationCap, title: "Education", desc: "Visualise historical architecture for students and teachers." },
  { icon: Users, title: "Tourism", desc: "Experience monuments beyond present-day ruins." },
  { icon: Building2, title: "Digital India", desc: "Accessible digital records of Indian cultural heritage." },
];

export function AboutPage() {
  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        {/* mission */}
        <section>
          <Reveal>
            <SectionHeading
              eyebrow="About the project"
              title="The problem, and the honest answer"
              subtitle="India's monuments are being lost to time, weather, conflict and neglect. When visitors see ruins today, the original form is often impossible to imagine. HeritageAI rebuilds that imagination — with the evidence and uncertainty always visible."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: "The problem", body: "Thousands of temples, forts, palaces and sites survive only as fragments. Tourists, students, researchers and conservation teams struggle to picture the monument as it once stood." },
              { title: "The approach", body: "Photograph the present, gather every historical record, analyse Kalinga architectural grammar, and generate a probable reconstruction — component by component — with confidence scores." },
              { title: "The commitment", body: "We do not claim AI output is historically accurate. Every reconstruction carries a disclaimer, per-component classifications and traceable evidence." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
                  <h3 className="font-serif text-xl text-gold-300">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-sand-300">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* innovation */}
        <section className="mt-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-gold-300/25 p-8 md:p-12">
              <div className="absolute inset-0 hero-panel" />
              <div className="relative">
                <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-400">
                  Key innovation
                </div>
                <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-sand-50 md:text-5xl">
                  Evidence-aware probabilistic heritage reconstruction
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sand-300">
                  Instead of saying “this is how the monument looked,” the platform says:{" "}
                  <em className="text-gold-200">
                    “based on the currently available evidence, this is one probable reconstruction — and here are the
                    confidence levels and sources supporting each individual component.”
                  </em>
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {["Historical Evidence", "Current Monument Data", "Architectural Knowledge", "AI Reconstruction", "Confidence + 3D Twin"].map((s, i, arr) => (
                    <div key={s} className="flex items-center gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-xs font-bold text-gold-300">
                        {i + 1}
                      </span>
                      <span className="text-sm text-sand-200">{s}</span>
                      {i < arr.length - 1 && <ArrowRight size={13} className="hidden text-gold-400/50 lg:block" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* technology */}
        <section className="mt-20">
          <Reveal>
            <SectionHeading
              eyebrow="Technology architecture"
              title="Scalable from prototype to national platform"
              subtitle="The prototype separates demonstrated features from production technology so real models and government datasets can plug in without redesign."
            />
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "Frontend", items: TECH.frontend },
              { title: "Backend & data", items: TECH.backend },
              { title: "AI & computer vision (production)", items: TECH.ai },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
                  <h3 className="font-serif text-xl text-sand-50">{c.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {c.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-sand-300">
                        <GitBranch size={13} className="mt-1 shrink-0 text-gold-400" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/monuments/konark/3d" className="flex items-center gap-2 rounded-full border border-gold-300/30 px-5 py-2.5 text-sm text-gold-200 hover:bg-gold-400/10">
                Try the 3D twin <ArrowRight size={14} />
              </Link>
              <Link to="/monuments/konark/confidence" className="flex items-center gap-2 rounded-full border border-sand-100/15 px-5 py-2.5 text-sm text-sand-200 hover:border-gold-300/50">
                See the confidence system <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </section>

        {/* roadmap */}
        <section className="mt-20">
          <Reveal>
            <SectionHeading
              eyebrow="Future roadmap"
              title="Ten phases to a national heritage twin network"
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ROADMAP.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6 transition-colors hover:border-gold-300/30">
                  <div className="flex items-center justify-between">
                    <r.icon size={20} className="text-gold-300" />
                    <span className="font-serif text-2xl text-sand-600">0{i + 1}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg leading-snug text-sand-50">{r.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-sand-400">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SIH value */}
        <section className="mt-20">
          <Reveal>
            <SectionHeading eyebrow="Why it matters" title="Value for Smart India" />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SIH_VALUE.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
                  <s.icon size={20} className="text-gold-300" />
                  <h3 className="mt-3 font-serif text-lg text-sand-50">{s.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-sand-400">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* data sources */}
        <section className="mt-20">
          <Reveal>
            <div className="rounded-2xl border border-sand-100/10 bg-ink-900/60 p-8">
              <h3 className="font-serif text-2xl text-sand-50">Data sources policy</h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sand-300">
                HeritageAI is designed to collect heritage information from legitimate open, public and licensed
                sources only: Archaeological Survey documentation, UNESCO records, Wikimedia Commons, open-access
                research, public-domain photographs and user-uploaded licensed material. Every resource keeps its
                source name, URL, author, date, license and a reliability level. We do not scrape or reuse copyrighted
                material without permission.
              </p>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
