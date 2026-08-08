import { useCallback, useRef, useState } from "react";
import { Columns, Expand, Minus, Scan, Square } from "lucide-react";
import { ReconstructionArtwork } from "./ReconstructionArtwork";
import { Img } from "../ui/Img";
import { cls } from "../../lib/utils";

type Mode = "slider" | "opacity";

export interface ReconstructionSource {
  type: "image" | "artwork";
  url?: string;
  alt?: string;
  /** Artwork id passed to the reconstruction SVG renderer. */
  artworkId?: string;
}

interface Props {
  currentUrl: string;
  currentAlt: string;
  reconstruction: ReconstructionSource;
  aspect?: string;
}

export function CompareSlider({ currentUrl, currentAlt, reconstruction, aspect = "aspect-[16/9]" }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [mode, setMode] = useState<Mode>("slider");
  const [opacity, setOpacity] = useState(70);
  const [dragging, setDragging] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, p)));
  }, []);

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      setFullscreen(false);
    } else {
      void el.requestFullscreen();
      setFullscreen(true);
    }
  };

  const renderReconstruction = () =>
    reconstruction.type === "image" ? (
      <Img src={reconstruction.url ?? ""} alt={reconstruction.alt ?? "Reconstruction"} className="absolute inset-0" />
    ) : (
      <ReconstructionArtwork id={reconstruction.artworkId} className="absolute inset-0" />
    );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-full border border-sand-100/15 bg-ink-900 p-1">
          <button
            onClick={() => setMode("slider")}
            className={cls(
              "flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium",
              mode === "slider" ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:text-sand-100",
            )}
          >
            <Columns size={13} /> Slider
          </button>
          <button
            onClick={() => setMode("opacity")}
            className={cls(
              "flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium",
              mode === "opacity" ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:text-sand-100",
            )}
          >
            <Square size={13} /> Opacity
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setPos(50);
              setOpacity(70);
            }}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-sand-100/15 px-3 py-1.5 text-xs text-sand-300 hover:text-sand-100"
          >
            <Scan size={13} /> Reset
          </button>
          <button
            onClick={toggleFullscreen}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-sand-100/15 px-3 py-1.5 text-xs text-sand-300 hover:text-sand-100"
          >
            {fullscreen ? <Minus size={13} /> : <Expand size={13} />}
            {fullscreen ? "Exit" : "Fullscreen"}
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className={cls(
          "relative select-none overflow-hidden rounded-2xl border border-sand-100/10 bg-ink-900",
          aspect,
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
        onPointerDown={(e) => {
          setDragging(true);
          try {
            (e.target as Element).releasePointerCapture?.(e.pointerId);
          } catch {
            /* pointer capture already released */
          }
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => dragging && updateFromClientX(e.clientX)}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 3));
          if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 3));
        }}
        tabIndex={0}
        role="slider"
        aria-valuenow={Math.round(pos)}
        aria-label="Current versus reconstruction comparison"
      >
        {/* Reconstruction (base layer) */}
        {renderReconstruction()}

        {/* Current photo clipped */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={mode === "slider" ? { width: `${pos}%` } : { opacity: 1 - opacity / 100 }}
        >
          <Img src={currentUrl} alt={currentAlt} className="absolute inset-0" eager />
        </div>

        {/* Divider + handle in slider mode */}
        {mode === "slider" && (
          <>
            <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
              <div className="absolute inset-y-0 -ml-px w-0.5 bg-sand-50 shadow-[0_0_12px_rgba(0,0,0,0.6)]" />
              <div className="absolute top-1/2 -ml-6 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-sand-50 text-ink-900 shadow-xl ring-4 ring-ink-950/40">
                <div className="flex gap-0.5">
                  <span className="h-4 w-0.5 bg-ink-700" />
                  <span className="h-4 w-0.5 bg-ink-700" />
                </div>
              </div>
            </div>
          </>
        )}

        {/* Opacity slider */}
        {mode === "opacity" && (
          <div className="absolute bottom-4 left-1/2 flex w-[60%] -translate-x-1/2 items-center gap-3 rounded-full bg-ink-950/70 px-4 py-2.5 backdrop-blur">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-sand-200">Current</span>
            <input
              type="range"
              min={0}
              max={100}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-sand-100/25 accent-[#bd9337]"
            />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-300">Reconstruction</span>
          </div>
        )}

        {/* Corner labels */}
        <span className="absolute left-3 top-3 rounded-full bg-ink-950/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sand-100 backdrop-blur">
          Current
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-gold-400/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-950 backdrop-blur">
          Reconstructed
        </span>

        <div className="pointer-events-none absolute inset-x-0 bottom-3 hidden justify-center md:flex">
          <span className="rounded-full bg-ink-950/60 px-3 py-1 text-[10px] text-sand-300 backdrop-blur">
            Drag to compare · use arrow keys on keyboard
          </span>
        </div>
      </div>
    </div>
  );
}
