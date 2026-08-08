import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Landmark, LogOut, Menu, UserRound, X } from "lucide-react";
import { useAuth } from "../../context/auth";
import { cls } from "../../lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/monuments", label: "Monuments" },
  { to: "/map", label: "Heritage Map" },
  { to: "/guide", label: "AI Guide" },
  { to: "/research", label: "Research" },
  { to: "/about", label: "About" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={cls(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-ink-950/90 backdrop-blur-xl border-b border-sand-100/10" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400/15 text-gold-300 ring-1 ring-gold-300/30 transition group-hover:bg-gold-400/25">
            <Landmark size={18} />
          </span>
          <span className="font-serif text-2xl tracking-wide text-sand-50">
            Heritage<span className="text-gold-gradient">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cls(
                  "rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors",
                  isActive
                    ? "bg-sand-100/10 text-gold-200"
                    : "text-sand-300 hover:text-sand-50 hover:bg-sand-100/5",
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <Link
              to="/dashboard"
              className="flex items-center gap-2 rounded-full border border-sand-100/15 bg-sand-100/5 px-4 py-1.5 text-sm text-sand-100 hover:border-gold-300/50"
            >
              <UserRound size={15} className="text-gold-300" />
              <span className="max-w-32 truncate">{user.name.split(" ")[0]}</span>
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-sand-200 hover:text-gold-200"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-gold-400 px-5 py-2 text-sm font-semibold text-ink-950 shadow-[0_8px_24px_-10px_rgba(189,147,55,0.8)] hover:bg-gold-300"
              >
                Join
              </Link>
            </>
          )}
          {user && (
            <button
              onClick={logout}
              title="Sign out"
              className="cursor-pointer rounded-full p-2 text-sand-400 hover:bg-sand-100/10 hover:text-sand-100"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>

        <button
          className="cursor-pointer rounded-lg p-2 text-sand-100 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-sand-100/10 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={({ isActive }) =>
                    cls(
                      "rounded-xl px-4 py-3 text-base font-medium",
                      isActive ? "bg-sand-100/10 text-gold-200" : "text-sand-200",
                    )
                  }
                >
                  {n.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2 border-t border-sand-100/10 pt-4">
                {user ? (
                  <>
                    <Link to="/dashboard" className="flex-1 rounded-full bg-gold-400 py-2.5 text-center text-sm font-semibold text-ink-950">
                      Dashboard
                    </Link>
                    <button onClick={logout} className="rounded-full border border-sand-100/20 px-5 text-sm text-sand-200">
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="flex-1 rounded-full border border-sand-100/20 py-2.5 text-center text-sm text-sand-200">
                      Sign in
                    </Link>
                    <Link to="/signup" className="flex-1 rounded-full bg-gold-400 py-2.5 text-center text-sm font-semibold text-ink-950">
                      Join
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
