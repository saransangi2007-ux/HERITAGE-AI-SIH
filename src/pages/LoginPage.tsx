import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { KeyRound, Landmark, Loader2 } from "lucide-react";
import { useAuth } from "../context/auth";

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={from} replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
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
            <h1 className="mt-5 text-center font-serif text-3xl text-sand-50">Welcome back</h1>
            <p className="mt-2 text-center text-sm text-sand-400">
              Sign in to the HeritageAI platform.
            </p>

            <form onSubmit={submit} className="mt-7 space-y-4">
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
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-sand-300">Password</span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-sand-100/15 bg-ink-950 px-4 py-3 text-sm text-sand-100 placeholder:text-sand-500 focus:border-gold-300/50 focus:outline-none"
                />
              </label>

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
                {busy ? <Loader2 size={16} className="animate-spin" /> : <KeyRound size={16} />}
                Sign in
              </button>
            </form>

            <div className="mt-6 rounded-xl border border-sand-100/10 bg-ink-950/50 p-4 text-xs text-sand-400">
              <div className="mb-2 font-semibold uppercase tracking-wider text-gold-400">Demo accounts</div>
              <div className="space-y-1.5">
                <div>Admin — <span className="font-mono text-sand-300">admin@heritageai.in</span> / <span className="font-mono text-sand-300">admin123</span></div>
                <div>Researcher — <span className="font-mono text-sand-300">researcher@heritageai.in</span> / <span className="font-mono text-sand-300">research123</span></div>
                <div>Visitor — <span className="font-mono text-sand-300">visitor@heritageai.in</span> / <span className="font-mono text-sand-300">visitor123</span></div>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-sand-400">
              New here?{" "}
              <Link to="/signup" className="font-medium text-gold-300 hover:text-gold-200">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
