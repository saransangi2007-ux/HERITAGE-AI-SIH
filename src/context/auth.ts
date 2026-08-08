import { createContext, useContext } from "react";
import type { Role, User } from "../lib/types";

export interface AuthState {
  user: User | null;
  login: (email: string, password: string) => Promise<User>;
  signup: (name: string, email: string, role: Role) => Promise<User>;
  logout: () => void;
}

export const AuthContext = createContext<AuthState | null>(null);

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
