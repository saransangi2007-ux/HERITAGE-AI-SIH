import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import { ArrowLeft, Box, Columns, Gauge, History, ImageIcon, Layers, ScrollText } from "lucide-react";
import type { Monument } from "../../lib/types";
import { fetchMonument, fetchMonumentDetail, useAsyncData } from "../../lib/services/monumentService";
import { Img } from "../../components/ui/Img";
import { ErrorState, Skeleton } from "../../components/ui/Skeleton";
import { cls } from "../../lib/utils";
import { ComingSoon } from "../ComingSoon";
import { DetailContext } from "./context";

const TABS = [
  { to: "", label: "Overview", icon: Layers, end: true },
  { to: "reconstruction", label: "Reconstruction", icon: ImageIcon },
  { to: "compare", label: "Current vs Reconstructed", icon: Columns },
  { to: "confidence", label: "Confidence", icon: Gauge },
  { to: "evidence", label: "Evidence", icon: ScrollText },
  { to: "timeline", label: "History", icon: History },
  { to: "3d", label: "3D Digital Twin", icon: Box },
];

export function MonumentLayout() {
  const { id = "" } = useParams();
  const detail = useAsyncData(() => fetchMonumentDetail(id));
  const summary = useAsyncData(() => fetchMonument(id));

  if (detail.loading || (detail.data === null && summary.loading)) {
    return (
      <div className="mx-auto max-w-7xl space-y-6 px-4 pb-20 pt-28 md:px-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-72 w-full rounded-2xl" />
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      </div>
    );
  }

  const data = detail.data;

  if (detail.error || (summary.error && !data)) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-32">
        <ErrorState
          message="We could not load this monument in the prototype catalogue."
          onRetry={() => {
            detail.reload();
            summary.reload();
          }}
        />
      </div>
    );
  }

  if (data && !data.fullyImplemented) {
    return <ComingSoon monument={data as Monument} />;
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-32">
        <ErrorState message="This monument does not exist in the prototype catalogue." />
      </div>
    );
  }

  return (
    <DetailContext.Provider value={data}>
      <div className="pt-16">
        {/* hero banner */}
        <div className="relative h-80 overflow-hidden md:h-[420px]">
          <Img src={data.image} alt={data.name} className="absolute inset-0" eager />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/25" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-7xl px-4 pb-6 md:px-6">
              <Link
                to="/monuments"
                className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-sand-300 hover:text-gold-200"
              >
                <ArrowLeft size={13} /> All monuments
              </Link>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-300">
                    {data.dynasty} · {data.century} · {data.style}
                  </div>
                  <h1 className="font-serif text-4xl text-sand-50 md:text-6xl">{data.name}</h1>
                  <p className="mt-2 text-sm text-sand-300">
                    {data.state} · {data.constructionPeriod} · {data.heritageStatus}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* disclaimer */}
        <div className="border-b border-sand-100/10 bg-gold-400/5">
          <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-3.5 md:px-6">
            <span className="mt-0.5 shrink-0 rounded-full bg-gold-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-300">
              Disclaimer
            </span>
            <p className="text-xs leading-relaxed text-sand-300">{data.disclaimer}</p>
          </div>
        </div>

        {/* tabs */}
        <div className="sticky top-16 z-30 border-b border-sand-100/10 bg-ink-950/85 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl overflow-x-auto px-4 md:px-6">
            <nav className="flex min-w-max gap-1 py-2">
              {TABS.map((t) => (
                <NavLink
                  key={t.label}
                  to={`/monuments/${data.id}/${t.to}`}
                  end={t.end}
                  className={({ isActive }) =>
                    cls(
                      "flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors",
                      isActive ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:bg-sand-100/5 hover:text-sand-100",
                    )
                  }
                >
                  <t.icon size={13} /> {t.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
          <Outlet context={data} />
        </div>
      </div>
    </DetailContext.Provider>
  );
}
