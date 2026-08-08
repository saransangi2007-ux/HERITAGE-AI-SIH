import { useEffect, useState } from "react";
import { placeholderDataUri } from "../../lib/images";
import { cls } from "../../lib/utils";

interface Props {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function Img({ src, alt, className, fallbackLabel, eager }: Props) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  const [current, setCurrent] = useState(src);

  useEffect(() => setCurrent(src), [src]);

  return (
    <div className={cls("relative overflow-hidden", className)}>
      {state === "loading" && (
        <div className="absolute inset-0 skeleton-line" aria-hidden />
      )}
      <img
        src={current}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        onLoad={() => setState("loaded")}
        onError={() => {
          setState("error");
          setCurrent(placeholderDataUri(fallbackLabel ?? alt.split(",")[0].slice(0, 42)));
        }}
        className={cls(
          "h-full w-full object-cover transition-all duration-700",
          state === "loaded" ? "opacity-100 blur-0" : "opacity-0 blur-sm",
        )}
      />
    </div>
  );
}
