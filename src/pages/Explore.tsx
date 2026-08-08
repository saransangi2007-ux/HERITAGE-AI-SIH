import { useMemo, useState } from "react";
import { FilterX, Search } from "lucide-react";
import { fetchMonuments, useAsyncData } from "../lib/services/monumentService";
import { MonumentCard } from "../components/monuments/MonumentCard";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Skeleton, ErrorState } from "../components/ui/Skeleton";

function SelectFilter({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-sand-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer rounded-xl border border-sand-100/15 bg-ink-900 px-3 py-2.5 text-sm text-sand-100 focus:border-gold-300/50 focus:outline-none"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Explore() {
  const { data, loading, error, reload } = useAsyncData(fetchMonuments);
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const [dynasty, setDynasty] = useState("");
  const [century, setCentury] = useState("");
  const [style, setStyle] = useState("");
  const [type, setType] = useState("");
  const [damage, setDamage] = useState("");

  const monuments = data ?? [];

  const options = useMemo(
    () => {
      const list = data ?? [];
      return {
        states: [...new Set(list.map((m) => m.state))].sort(),
        dynasties: [...new Set(list.map((m) => m.dynasty))].sort(),
        centuries: [...new Set(list.map((m) => m.century))].sort(),
        styles: [...new Set(list.map((m) => m.style))].sort(),
        types: [...new Set(list.map((m) => m.type))].sort(),
        damages: [...new Set(list.map((m) => m.damageLevel))].sort(),
      };
    },
    [data],
  );

  const filtered = monuments.filter((m) => {
    const q = query.trim().toLowerCase();
    const text = `${m.name} ${m.state} ${m.dynasty} ${m.style} ${m.century} ${m.shortDescription}`.toLowerCase();
    return (
      (!q || text.includes(q)) &&
      (!state || m.state === state) &&
      (!dynasty || m.dynasty === dynasty) &&
      (!century || m.century === century) &&
      (!style || m.style === style) &&
      (!type || m.type === type) &&
      (!damage || m.damageLevel === damage)
    );
  });

  const hasActiveFilters = Boolean(query || state || dynasty || century || style || type || damage);
  const clear = () => {
    setQuery("");
    setState("");
    setDynasty("");
    setCentury("");
    setStyle("");
    setType("");
    setDamage("");
  };

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Explore monuments"
          title="India's heritage, one monument at a time"
          subtitle="Browse the catalogue. The Sun Temple at Konark and the Nalanda Mahavihara carry full reconstructions; the rest are queued for the national digital heritage repository."
        />

        {/* search + filters */}
        <div className="mt-8 space-y-4 rounded-2xl border border-sand-100/10 bg-ink-900/60 p-5">
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, state, dynasty, style…"
              className="w-full rounded-full border border-sand-100/15 bg-ink-950 py-3 pl-11 pr-4 text-sm text-sand-100 placeholder:text-sand-500 focus:border-gold-300/50 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <SelectFilter label="State" value={state} options={options.states} onChange={setState} />
            <SelectFilter label="Dynasty" value={dynasty} options={options.dynasties} onChange={setDynasty} />
            <SelectFilter label="Century" value={century} options={options.centuries} onChange={setCentury} />
            <SelectFilter label="Style" value={style} options={options.styles} onChange={setStyle} />
            <SelectFilter label="Type" value={type} options={options.types} onChange={setType} />
            <SelectFilter label="Damage" value={damage} options={options.damages} onChange={setDamage} />
          </div>
          <div className="flex items-center justify-between text-xs text-sand-400">
            <span>
              Showing <strong className="text-sand-100">{filtered.length}</strong> of {monuments.length} monuments
            </span>
            {hasActiveFilters && (
              <button
                onClick={clear}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-sand-100/15 px-3 py-1.5 text-sand-300 hover:border-terra-400/50 hover:text-terra-300"
              >
                <FilterX size={13} /> Clear filters
              </button>
            )}
          </div>
        </div>

        {/* grid */}
        {loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="mt-8">
            <ErrorState message={error} onRetry={reload} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-sand-100/10 bg-ink-900/60 p-12 text-center">
            <div className="text-3xl">🏛️</div>
            <h3 className="mt-3 font-serif text-2xl text-sand-50">No monuments match these filters</h3>
            <p className="mt-2 text-sm text-sand-400">Try clearing some filters or searching more broadly.</p>
            <button onClick={clear} className="mt-4 cursor-pointer rounded-full border border-gold-300/40 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-gold-200 hover:bg-gold-300/10">
              Clear all
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((m) => (
              <MonumentCard key={m.id} monument={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
