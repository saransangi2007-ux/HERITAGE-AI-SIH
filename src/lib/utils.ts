export const cls = (...parts: (string | false | null | undefined)[]): string =>
  parts.filter(Boolean).join(" ");

export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Format an evidence type id into a human label. */
export const evidenceTypeLabel = (t: string): string =>
  t.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export const pct = (n: number): string => `${Math.round(n)}%`;

export const num = (n: number): string => n.toLocaleString("en-IN");

/** Grade text for a confidence score. */
export function confidenceGrade(n: number): string {
  if (n >= 90) return "Strong evidence";
  if (n >= 75) return "Good evidence";
  if (n >= 60) return "Moderate evidence";
  if (n >= 45) return "Limited evidence";
  return "Hypothesis";
}
