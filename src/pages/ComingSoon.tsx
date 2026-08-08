import { Link } from "react-router-dom";
import { ArrowLeft, CalendarClock, Construction } from "lucide-react";
import type { Monument } from "../lib/types";
import { Img } from "../components/ui/Img";
import { Badge } from "../components/ui/Badge";

export function ComingSoon({ monument }: { monument: Monument }) {
  return (
    <div className="pt-16">
      <div className="relative h-72 overflow-hidden md:h-96">
        <Img src={monument.image} alt={monument.name} className="absolute inset-0" eager />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/20" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-4 pb-6 md:px-6">
            <Link to="/monuments" className="mb-3 inline-flex items-center gap-1.5 text-xs text-sand-300 hover:text-gold-200">
              <ArrowLeft size={13} /> All monuments
            </Link>
            <h1 className="font-serif text-4xl text-sand-50 md:text-6xl">{monument.name}</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-14 text-center md:px-6">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-400/10 text-gold-300 ring-1 ring-gold-300/30">
          <Construction size={30} />
        </div>
        <Badge tone="gold" className="mb-4">Coming soon</Badge>
        <h2 className="font-serif text-3xl text-sand-50 md:text-4xl">
          Reconstruction in progress
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sand-300">
          {monument.name} ({monument.state}, {monument.dynasty}, {monument.century}) is queued for the
          evidence-based reconstruction pipeline. The current prototype fully demonstrates the pipeline on the
          Sun Temple at Konark and the Nalanda Mahavihara.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/monuments/nalanda"
            className="rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-ink-950 hover:bg-gold-300"
          >
            Explore the Nalanda reconstruction
          </Link>
          <Link
            to="/monuments"
            className="flex items-center gap-2 rounded-full border border-sand-100/20 px-6 py-3 text-sm text-sand-200 hover:border-gold-300/50"
          >
            <CalendarClock size={15} /> Back to catalogue
          </Link>
        </div>

        <div className="mt-12 rounded-2xl border border-sand-100/10 bg-ink-900/60 p-6 text-left">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Queued details</div>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            {[
              ["State", monument.state],
              ["Era / Century", `${monument.era} · ${monument.century}`],
              ["Dynasty", monument.dynasty],
              ["Style", monument.style],
              ["Condition", monument.condition],
              ["Damage level", monument.damageLevel],
              ["Heritage status", monument.heritageStatus],
              ["Builder", monument.builder],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-b border-sand-100/5 pb-2">
                <dt className="text-sand-400">{k}</dt>
                <dd className="text-right font-medium text-sand-100">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
