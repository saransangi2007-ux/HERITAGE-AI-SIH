import { cls } from "../../lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cls("skeleton-line rounded-lg", className)} aria-hidden />;
}

export function ErrorState({
  title = "Something went wrong",
  message = "We could not load this section. Please try again.",
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="glass flex flex-col items-center gap-3 rounded-2xl px-6 py-14 text-center">
      <div className="text-3xl">🏛️</div>
      <h3 className="font-serif text-2xl text-sand-100">{title}</h3>
      <p className="max-w-md text-sm text-sand-300">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 cursor-pointer rounded-full border border-gold-300/40 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-gold-200 hover:bg-gold-300/10"
        >
          Retry
        </button>
      )}
    </div>
  );
}
