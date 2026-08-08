import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  Box,
  CheckCircle2,
  ClipboardList,
  FilePlus2,
  FolderOpen,
  Landmark,
  Layers,
  LogOut,
  Plus,
  ScrollText,
  ShieldAlert,
  Sparkles,
  Upload,
  UserRound,
  XCircle,
} from "lucide-react";
import { useAuth } from "../context/auth";
import { MONUMENTS } from "../lib/data/monuments";
import { KONARK } from "../lib/data/konark";
import { cls, evidenceTypeLabel } from "../lib/utils";

const STORAGE_KEY = "heritageai.contributions";

interface Contribution {
  id: string;
  type: "evidence" | "research" | "monument";
  title: string;
  meta: string;
  date: string;
  status: "submitted" | "approved";
}

function loadContributions(): Contribution[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as Contribution[];
  } catch {
    return [];
  }
}

function StatsCard({ icon: Icon, label, value, tone }: { icon: typeof Box; label: string; value: string; tone: string }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${tone}22`, color: tone }}>
        <Icon size={18} />
      </div>
      <div className="mt-3 font-serif text-3xl text-sand-50">{value}</div>
      <div className="mt-1 text-xs text-sand-400">{label}</div>
    </div>
  );
}

export function DashboardPage() {
  const { user, logout } = useAuth();
  const [contributions, setContributions] = useState<Contribution[]>(loadContributions);
  const [activeTab, setActiveTab] = useState("overview");
  const [notice, setNotice] = useState<string | null>(null);

  // form states
  const [title, setTitle] = useState("");
  const [meta, setMeta] = useState("");
  const [type, setType] = useState<"evidence" | "research" | "monument">("evidence");

  // admin states
  const [reviewed, setReviewed] = useState<Record<string, "approved" | "rejected">>({});

  const pendingComponents = KONARK.components.filter((c) => c.status === "pending");

  const stats = useMemo(
    () => ({
      total: MONUMENTS.length,
      reconstructed: MONUMENTS.filter((m) => m.fullyImplemented).length,
      pending: MONUMENTS.filter((m) => m.reconstructionStatus !== "complete").length,
      evidence: KONARK.evidence.length + contributions.filter((c) => c.type === "evidence").length,
      research: KONARK.evidence.length + contributions.filter((c) => c.type === "research").length,
    }),
    [contributions],
  );

  if (!user) return <Navigate to="/login" state={{ from: "/dashboard" }} replace />;

  const isAdmin = user.role === "admin";
  const isResearcher = user.role === "researcher" || isAdmin;

  const addContribution = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const c: Contribution = {
      id: `c-${Date.now()}`,
      type,
      title: title.trim(),
      meta: meta.trim(),
      date: new Date().toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" }),
      status: isAdmin ? "approved" : "submitted",
    };
    const next = [c, ...contributions];
    setContributions(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setTitle("");
    setMeta("");
    setNotice(`${type === "monument" ? "Monument" : type === "evidence" ? "Evidence record" : "Research document"} added — ${isAdmin ? "approved" : "awaiting admin approval"}.`);
    setTimeout(() => setNotice(null), 3500);
  };

  const tabs = isAdmin
    ? [
        { id: "overview", label: "Overview", icon: ClipboardList },
        { id: "manage", label: "Manage monuments", icon: Landmark },
        { id: "review", label: "Review reconstructions", icon: CheckCircle2 },
        { id: "contribute", label: "Add data", icon: Plus },
        { id: "versions", label: "Reconstruction versions", icon: Layers },
      ]
    : isResearcher
      ? [
          { id: "overview", label: "Overview", icon: ClipboardList },
          { id: "contribute", label: "Contribute evidence", icon: FilePlus2 },
          { id: "versions", label: "Reconstruction versions", icon: Layers },
        ]
      : [
          { id: "overview", label: "Overview", icon: ClipboardList },
          { id: "explore", label: "Explore", icon: FolderOpen },
        ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-24 md:px-6">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-300 ring-1 ring-gold-300/30">
            <UserRound size={26} />
          </div>
          <div>
            <h1 className="font-serif text-3xl text-sand-50">{user.name}</h1>
            <div className="mt-0.5 flex items-center gap-2 text-sm text-sand-400">
              {user.email}
              <span className="rounded-full bg-gold-400/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                {user.role}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex cursor-pointer items-center gap-2 rounded-full border border-sand-100/15 px-5 py-2.5 text-sm text-sand-300 hover:border-terra-400/50 hover:text-terra-300"
        >
          <LogOut size={15} /> Sign out
        </button>
      </div>

      {/* notice */}
      {notice && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-verified/30 bg-verified/10 px-4 py-3 text-sm text-verified">
          <CheckCircle2 size={16} /> {notice}
        </div>
      )}

      {/* tabs */}
      <div className="mt-8 flex flex-wrap gap-1.5 rounded-2xl border border-sand-100/10 bg-ink-900 p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={cls(
              "flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
              activeTab === t.id ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:bg-sand-100/5 hover:text-sand-100",
            )}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {/* ============ OVERVIEW ============ */}
      {activeTab === "overview" && (
        <div className="mt-8 space-y-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            <StatsCard icon={Landmark} label="Total monuments" value={String(stats.total)} tone="#d2ac53" />
            <StatsCard icon={Box} label="Reconstructed monuments" value={String(stats.reconstructed)} tone="#2f9e62" />
            <StatsCard icon={Layers} label="Pending reconstructions" value={String(stats.pending)} tone="#c98a2b" />
            <StatsCard icon={ScrollText} label="Evidence records" value={String(stats.evidence)} tone="#e0a184" />
            <StatsCard icon={FilePlus2} label="Research contributions" value={String(stats.research)} tone="#8ab4d2" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
              <h3 className="font-serif text-xl text-sand-50">Your role: {user.role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sand-300">
                {isAdmin &&
                  "As an administrator you can add monuments, upload evidence, set confidence levels and approve reconstructions."}
                {user.role === "researcher" &&
                  "As a researcher you can contribute evidence and historical documents. Submissions await admin validation."}
                {user.role === "visitor" && "As a visitor you can explore monuments, reconstructions, confidence analysis and the 3D twins."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/monuments/konark" className="rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-ink-950 hover:bg-gold-300">
                  Konark reconstruction
                </Link>
                <Link to="/guide" className="rounded-full border border-sand-100/20 px-5 py-2.5 text-sm text-sand-200 hover:border-gold-300/50">
                  Ask the AI Guide
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
              <h3 className="font-serif text-xl text-sand-50">Your contributions</h3>
              {contributions.length === 0 ? (
                <p className="mt-3 text-sm text-sand-400">
                  No contributions yet. {isResearcher ? "Use the “Contribute evidence” tab to add records." : "Use the navigation to explore the platform."}
                </p>
              ) : (
                <ul className="mt-4 space-y-2">
                  {contributions.map((c) => (
                    <li key={c.id} className="flex items-center justify-between gap-3 rounded-xl border border-sand-100/10 bg-ink-950/50 px-4 py-3 text-sm">
                      <div>
                        <div className="font-medium text-sand-100">{c.title}</div>
                        <div className="text-xs text-sand-500">{evidenceTypeLabel(c.type)} · {c.date} · {c.meta || "—"}</div>
                      </div>
                      <span className={cls("shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase", c.status === "approved" ? "bg-verified/15 text-verified" : "bg-inferred/15 text-inferred")}>
                        {c.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============ MANAGE MONUMENTS (admin) ============ */}
      {activeTab === "manage" && isAdmin && (
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2 text-xs text-sand-400">
            <ShieldAlert size={14} className="text-gold-400" />
            Demo panel — monument CRUD is simulated locally; a real API writes to PostgreSQL.
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MONUMENTS.map((m) => (
              <div key={m.id} className="rounded-2xl border border-sand-100/10 bg-ink-900/70 p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-serif text-lg leading-snug text-sand-50">{m.name}</h4>
                  <span className={cls("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase", m.fullyImplemented ? "bg-verified/15 text-verified" : "bg-sand-100/10 text-sand-400")}>
                    {m.fullyImplemented ? "Live" : "Queued"}
                  </span>
                </div>
                <div className="mt-2 text-xs text-sand-400">{m.state} · {m.dynasty}</div>
                <div className="mt-3 flex items-center gap-2">
                  <button className="cursor-pointer rounded-full border border-sand-100/15 px-3 py-1.5 text-xs text-sand-300 hover:border-gold-300/50">
                    Edit
                  </button>
                  <button className="cursor-pointer rounded-full border border-sand-100/15 px-3 py-1.5 text-xs text-sand-300 hover:border-gold-300/50">
                    Images
                  </button>
                  <button className="cursor-pointer rounded-full border border-sand-100/15 px-3 py-1.5 text-xs text-sand-300 hover:border-gold-300/50">
                    3D model
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============ REVIEW RECONSTRUCTIONS (admin) ============ */}
      {activeTab === "review" && isAdmin && (
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-2 rounded-xl border border-inferred/25 bg-inferred/10 px-4 py-3 text-xs text-inferred">
            {pendingComponents.length} reconstruction components await validation.
          </div>
          {pendingComponents.map((c) => {
            const decision = reviewed[c.id];
            return (
              <div key={c.id} className="rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-xl text-sand-50">{c.name}</h4>
                    <p className="mt-1 max-w-2xl text-sm text-sand-300">{c.description}</p>
                  </div>
                  <span className="rounded-full bg-inferred/15 px-3 py-1 text-[11px] font-semibold text-inferred">
                    {c.evidenceLevel} · {c.confidence}%
                  </span>
                </div>
                <div className="mt-4 rounded-xl border border-sand-100/10 bg-ink-950/50 p-4 text-sm text-sand-300">
                  <span className="font-semibold text-sand-100">Reasoning:</span> {c.reasoning}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setReviewed((r) => ({ ...r, [c.id]: "approved" }))}
                    className={cls(
                      "flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition",
                      decision === "approved" ? "bg-verified text-sand-50" : "border border-verified/40 text-verified hover:bg-verified/10",
                    )}
                  >
                    <CheckCircle2 size={15} /> {decision === "approved" ? "Approved" : "Approve"}
                  </button>
                  <button
                    onClick={() => setReviewed((r) => ({ ...r, [c.id]: "rejected" }))}
                    className={cls(
                      "flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition",
                      decision === "rejected" ? "bg-terra-500 text-sand-50" : "border border-terra-400/40 text-terra-300 hover:bg-terra-500/10",
                    )}
                  >
                    <XCircle size={15} /> {decision === "rejected" ? "Rejected" : "Reject"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ============ CONTRIBUTE (admin / researcher) ============ */}
      {activeTab === "contribute" && isResearcher && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <form onSubmit={addContribution} className="space-y-4 rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
            <h3 className="font-serif text-xl text-sand-50">Add {type === "monument" ? "monument" : type === "evidence" ? "evidence record" : "research document"}</h3>
            <div>
              <span className="mb-1.5 block text-xs font-medium text-sand-300">Contribution type</span>
              <div className="grid grid-cols-3 gap-2">
                {(["evidence", "research", "monument"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={cls(
                      "cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium capitalize transition-colors",
                      type === t ? "border-gold-300/60 bg-gold-400/15 text-gold-200" : "border-sand-100/15 text-sand-400 hover:text-sand-200",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-sand-300">Title</span>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={type === "evidence" ? "e.g. ASI excavation report, Konark 1961" : "Title of the record"}
                className="w-full rounded-xl border border-sand-100/15 bg-ink-950 px-4 py-3 text-sm text-sand-100 placeholder:text-sand-500 focus:border-gold-300/50 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-sand-300">
                {type === "evidence" ? "Source / date / licence" : "Source / author"}
              </span>
              <textarea
                value={meta}
                onChange={(e) => setMeta(e.target.value)}
                rows={3}
                placeholder="e.g. Archaeological Survey of India · 1961 · Government publication"
                className="w-full rounded-xl border border-sand-100/15 bg-ink-950 px-4 py-3 text-sm text-sand-100 placeholder:text-sand-500 focus:border-gold-300/50 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-ink-950 hover:bg-gold-300"
            >
              <Upload size={15} /> Submit for review
            </button>
          </form>

          <div className="space-y-4">
            <div className="rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
              <h3 className="font-serif text-xl text-sand-50">Recent contributions</h3>
              {contributions.length === 0 ? (
                <p className="mt-3 text-sm text-sand-400">Nothing contributed yet.</p>
              ) : (
                <ul className="mt-4 space-y-2">
                  {contributions.map((c) => (
                    <li key={c.id} className="rounded-xl border border-sand-100/10 bg-ink-950/50 px-4 py-3 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-sand-100">{c.title}</span>
                        <span className={cls("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase", c.status === "approved" ? "bg-verified/15 text-verified" : "bg-inferred/15 text-inferred")}>
                          {c.status}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-sand-500">{c.meta || "—"} · {c.date}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl border border-sand-100/10 bg-ink-900/70 p-6">
              <h3 className="font-serif text-xl text-sand-50">Validation workflow</h3>
              <ol className="mt-3 space-y-2 text-sm text-sand-300">
                <li><span className="font-semibold text-gold-300">1.</span> Researcher submits evidence with source metadata</li>
                <li><span className="font-semibold text-gold-300">2.</span> Admin validates source, licence and reliability</li>
                <li><span className="font-semibold text-gold-300">3.</span> Approved records enter the evidence register</li>
                <li><span className="font-semibold text-gold-300">4.</span> The AI pipeline may reference them in future reconstructions</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* ============ VERSIONS ============ */}
      {activeTab === "versions" && (
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-2 rounded-xl border border-sand-100/10 bg-ink-900/60 px-4 py-3 text-xs text-sand-400">
            <Sparkles size={14} className="text-gold-400" />
            Reconstruction versions track how a hypothesis changes as evidence is added. Shown here for Konark.
          </div>
          {[
            { v: "v3.2", date: "Current", note: "Added 1890 photograph cross-referencing; sanctum tower confidence revised 58% → 62%." },
            { v: "v3.1", date: "Previous", note: "Wheel carving details updated from photo documentation; platform 93%." },
            { v: "v3.0", date: "Published", note: "First public probable reconstruction with component confidence map." },
            { v: "v2.0", date: "Internal", note: "Baseline from Beglar plans and Kalinga comparanda." },
            { v: "v1.0", date: "Seed", note: "Evidence register assembled; no reconstruction output." },
          ].map((v) => (
            <div key={v.v} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sand-100/10 bg-ink-900/70 px-6 py-4">
              <div className="flex items-center gap-4">
                <span className="rounded-lg bg-gold-400/12 px-3 py-1.5 font-mono text-xs text-gold-300">{v.v}</span>
                <div>
                  <div className="text-sm font-medium text-sand-100">{v.note}</div>
                  <div className="text-xs text-sand-500">{v.date}</div>
                </div>
              </div>
              <button className="cursor-pointer rounded-full border border-sand-100/15 px-4 py-2 text-xs text-sand-300 hover:border-gold-300/50">
                View version
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ============ EXPLORE (visitor) ============ */}
      {activeTab === "explore" && (
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { to: "/monuments", label: "Explore monuments", desc: "Browse the full catalogue." },
            { to: "/monuments/konark/reconstruction", label: "Konark reconstruction", desc: "See the probable original form." },
            { to: "/monuments/konark/3d", label: "3D digital twin", desc: "Rotate the reconstructed temple." },
            { to: "/guide", label: "AI Heritage Guide", desc: "Ask questions about the monument." },
            { to: "/map", label: "Heritage map", desc: "Locate monuments across India." },
            { to: "/research", label: "Research library", desc: "Browse sources behind reconstructions." },
          ].map((c) => (
            <Link key={c.to + c.label} to={c.to} className="rounded-2xl border border-sand-100/10 bg-ink-900/70 p-5 transition-colors hover:border-gold-300/40">
              <h4 className="font-serif text-lg text-gold-300">{c.label}</h4>
              <p className="mt-1 text-sm text-sand-400">{c.desc}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
