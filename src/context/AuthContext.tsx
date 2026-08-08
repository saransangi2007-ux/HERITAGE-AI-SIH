import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import type { Role, User } from "../lib/types";
import { AuthContext, type AuthState } from "./auth";

const STORAGE_KEY = "heritageai.user";

const DEMO_ACCOUNTS: { email: string; password: string; user: User }[] = [
  {
    email: "admin@heritageai.in",
    password: "admin123",
    user: { name: "Dr. Aditya Rao", email: "admin@heritageai.in", role: "admin" },
  },
  {
    email: "researcher@heritageai.in",
    password: "research123",
    user: { name: "Priya Nair", email: "researcher@heritageai.in", role: "researcher" },
  },
  {
    email: "visitor@heritageai.in",
    password: "visitor123",
    user: { name: "Aarav Sharma", email: "visitor@heritageai.in", role: "visitor" },
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as User);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const persist = (u: User) => {
    setUser(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
  };

  const value = useMemo<AuthState>(
    () => ({
      user,
      async login(email: string, password: string) {
        await new Promise((r) => setTimeout(r, 650));
        const acc = DEMO_ACCOUNTS.find(
          (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password,
        );
        if (!acc) throw new Error("Invalid credentials. Try admin@heritageai.in / admin123");
        persist(acc.user);
        return acc.user;
      },
      async signup(name: string, email: string, role: Role) {
        await new Promise((r) => setTimeout(r, 650));
        if (!name.trim() || !email.includes("@")) throw new Error("Please enter a valid name and email.");
        const u: User = { name, email, role };
        persist(u);
        return u;
      },
      logout() {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
