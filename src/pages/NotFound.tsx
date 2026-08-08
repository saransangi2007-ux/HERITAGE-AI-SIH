import { Link } from "react-router-dom";
import { Landmark } from "lucide-react";

export function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-400/10 text-gold-300 ring-1 ring-gold-300/30">
        <Landmark size={30} />
      </div>
      <h1 className="mt-6 font-serif text-6xl text-sand-50">404</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-sand-400">
        This part of the monument has collapsed — the page you are looking for does not exist. The record is lost, but
        the rest of the site is standing.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-ink-950 hover:bg-gold-300"
      >
        Return to the platform
      </Link>
    </div>
  );
}
