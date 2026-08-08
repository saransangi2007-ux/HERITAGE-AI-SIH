import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Landmark, Loader2, UserPlus } from "lucide-react";
import { useAuth } from "../context/auth";
import type { Role } from "../lib/types";
import { cls } from "../lib/utils";

export function SignupPage() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("visitor");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await signup(name, email, role);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 pt-16">
      <div className="w-full max-w-md">
        <div className="relative overflow-hidden rounded-3xl border border-sand-100/10 p-8">
          <div className="absolute inset-0 hero-panel" />
          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-400/15 text-gold-300 ring-1 ring-gold-300/30">
              <Landmark size={26} />
            </div>
            <h1 className="mt-5 text-center font-serif text-3xl text-sand-50">Join HeritageAI</h1>
            <p className="mt-2 text-center text-sm text-sand-400">
              Create an account to contribute and collaborate.
            </p>

            <form onSubmit={submit} className="mt-7 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-sand-300">Full name</span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-sand-100/15 bg-ink-950 px-4 py-3 text-sm text-sand-100 placeholder:text-sand-500 focus:border-gold-300/50 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-sand-300">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@heritageai.in"
                  className="w-full rounded-xl border border-sand-100/15 bg-ink-950 px-4 py-3 text-sm text-sand-100 placeholder:text-sand-500 focus:border-gold-300/50 focus:outline-none"
                />
              </label>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-sand-300">Role</span>
                <div className="grid grid-cols-3 gap-2">
                  {(["visitor", "researcher", "admin"] as Role[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={cls(
                        "cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium capitalize transition-colors",
                        role === r
                          ? "border-gold-300/60 bg-gold-400/15 text-gold-200"
                          : "border-sand-100/15 text-sand-400 hover:text-sand-200",
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] text-sand-500">
                  {role === "researcher" && "Can contribute evidence and documents."}
                  {role === "admin" && "Can manage monuments, evidence and validation."}
                  {role === "visitor" && "Can explore monuments and reconstructions."}
                </p>
              </div>

              {error && (
                <div className="rounded-xl border border-terra-400/30 bg-terra-500/10 px-4 py-3 text-xs text-terra-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 py-3 text-sm font-semibold text-ink-950 transition hover:bg-gold-300 disabled:opacity-50"
              >
                {busy ? <Loader2 size={16} className="animate-spin" /> : <UserPlus size={16} />}
                Create account
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-sand-400">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-gold-300 hover:text-gold-200">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
