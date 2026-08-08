import type { ReactNode } from "react";
import { cls } from "../../lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cls("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <div
          className={cls(
            "mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-400",
            align === "center" && "justify-center",
          )}
        >
          <span className="h-px w-8 bg-gold-400/50" />
          {eyebrow}
          {align === "center" && <span className="h-px w-8 bg-gold-400/50" />}
        </div>
      )}
      <h2 className="font-serif text-4xl font-medium leading-tight text-sand-50 md:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-sand-300">{subtitle}</p>}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-400">
      <span className="h-px w-8 bg-gold-400/50" />
      {children}
    </div>
  );
}
