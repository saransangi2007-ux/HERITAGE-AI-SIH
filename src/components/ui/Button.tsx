import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cls } from "../../lib/utils";

type Variant = "primary" | "outline" | "ghost" | "gold";
type Size = "sm" | "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-terra-500 text-sand-50 hover:bg-terra-400 shadow-[0_8px_30px_-10px_rgba(184,78,39,0.7)]",
  outline:
    "border border-sand-200/25 text-sand-100 hover:bg-sand-100/5 hover:border-gold-300/60",
  ghost: "text-sand-200 hover:text-gold-200 hover:bg-sand-100/5",
  gold: "bg-gold-400 text-ink-950 hover:bg-gold-300 shadow-[0_8px_30px_-10px_rgba(189,147,55,0.8)]",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3.5 text-xs gap-1.5",
  md: "h-11 px-6 text-sm gap-2",
  lg: "h-13 px-8 text-base gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props) {
  return (
    <button
      className={cls(
        "inline-flex items-center justify-center rounded-full font-medium tracking-wide transition-all duration-200",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70 disabled:opacity-50 disabled:pointer-events-none",
        "cursor-pointer select-none active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
