import type { ReactNode } from "react";
import { cls } from "../../lib/utils";

type Tone = "default" | "gold" | "terra" | "green" | "ink";

const tones: Record<Tone, string> = {
  default: "bg-sand-100/10 text-sand-200 border-sand-100/15",
  gold: "bg-gold-400/10 text-gold-300 border-gold-300/25",
  terra: "bg-terra-500/10 text-terra-300 border-terra-400/30",
  green: "bg-verified/10 text-verified border-verified/30",
  ink: "bg-ink-700/60 text-sand-200 border-ink-600",
};

export function Badge({
  tone = "default",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cls(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
