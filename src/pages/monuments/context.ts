import { createContext, useContext } from "react";
import type { MonumentDetail } from "../../lib/types";

export const DetailContext = createContext<MonumentDetail | null>(null);

export function useDetail(): MonumentDetail {
  const d = useContext(DetailContext);
  if (!d) throw new Error("useDetail must be used inside a monument route");
  return d;
}
