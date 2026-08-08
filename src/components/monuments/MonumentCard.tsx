import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import type { Monument } from "../../lib/types";
import { Img } from "../ui/Img";
import { Badge } from "../ui/Badge";
import { cls } from "../../lib/utils";

export function MonumentCard({ monument }: { monument: Monument }) {
  const m = monument;
  return (
    <Link
      to={`/monuments/${m.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand-100/10 bg-ink-900 transition-all duration-300 hover:-translate-y-1 hover:border-gold-300/40 hover:shadow-[0_20px_60px_-20px_rgba(189,147,55,0.25)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Img
          src={m.image}
          alt={m.name}
          className="absolute inset-0"
          fallbackLabel={m.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          {m.fullyImplemented ? (
            <Badge tone="gold">
              <BadgeCheck size={11} /> Reconstruction live
            </Badge>
          ) : (
            <Badge>Coming soon</Badge>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
            {m.dynasty} · {m.century}
          </div>
          <h3 className="font-serif text-2xl leading-tight text-sand-50 transition-colors group-hover:text-gold-200">
            {m.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-sm leading-relaxed text-sand-300 line-clamp-2">{m.shortDescription}</p>

        <div className="mt-auto space-y-2 border-t border-sand-100/10 pt-4 text-xs">
          <div className="flex items-center gap-2 text-sand-400">
            <MapPin size={12} className="text-gold-400" /> {m.state} · {m.style}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-sand-400">
              Condition:{" "}
              <span
                className={cls(
                  "font-semibold",
                  m.damageLevel === "Severe" ? "text-terra-300" : m.damageLevel === "Moderate" ? "text-inferred" : "text-verified",
                )}
              >
                {m.condition}
              </span>
            </span>
            <span className="flex items-center gap-1 font-medium text-gold-300 transition-transform group-hover:translate-x-1">
              Explore <ArrowRight size={13} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
