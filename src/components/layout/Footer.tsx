import { Link } from "react-router-dom";
import { Landmark, ShieldCheck, Info } from "lucide-react";

const FOOTER_COLS = [
  {
    title: "Explore",
    links: [
      { label: "Explore Monuments", to: "/monuments" },
      { label: "Konark Sun Temple", to: "/monuments/konark" },
      { label: "Nalanda Mahavihara", to: "/monuments/nalanda" },
      { label: "Heritage Map", to: "/map" },
      { label: "Research Library", to: "/research" },
    ],
  },
  {
    title: "Experience",
    links: [
      { label: "AI Heritage Guide", to: "/guide" },
      { label: "Reconstruction", to: "/monuments/konark/reconstruction" },
      { label: "Confidence Analysis", to: "/monuments/konark/confidence" },
      { label: "3D Digital Twin", to: "/monuments/konark/3d" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "About the Project", to: "/about" },
      { label: "Technology", to: "/about/technology" },
      { label: "Future Roadmap", to: "/about/roadmap" },
      { label: "Sign in", to: "/login" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-sand-100/10 bg-ink-950">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400/15 text-gold-300 ring-1 ring-gold-300/30">
                <Landmark size={18} />
              </span>
              <span className="font-serif text-2xl text-sand-50">
                Heritage<span className="text-gold-gradient">AI</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand-400">
              Evidence-aware, AI-assisted probable reconstruction and digital twins of India's lost
              and damaged heritage.
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs text-sand-500">
              <ShieldCheck size={14} className="text-verified" />
              Not AI history — AI-assisted probable history, with evidence shown.
            </p>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label + l.to}>
                    <Link
                      to={l.to}
                      className="text-sm text-sand-300 transition-colors hover:text-gold-200"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-sand-100/10 pt-6 text-xs leading-relaxed text-sand-500">
          <p className="flex items-start gap-2">
            <Info size={14} className="mt-0.5 shrink-0 text-gold-400" />
            All reconstructions are probable, evidence-based visualizations and must not be treated
            as exact historical records. Imagery is sourced from Wikimedia Commons under public
            domain or free licenses, and is credited in the dataset.
          </p>
          <p>© {new Date().getFullYear()} HeritageAI — Smart India Hackathon prototype. Built for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
