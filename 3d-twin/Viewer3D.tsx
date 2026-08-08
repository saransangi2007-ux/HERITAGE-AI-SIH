import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import {
  Box,
  Clapperboard,
  Focus,
  Loader2,
  Maximize2,
  Minimize2,
  RefreshCw,
  Sun as SunIcon,
  X,
  Zap,
} from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { KonarkModel } from "./KonarkModel";
import { NalandaModel } from "./NalandaModel";
import { TWINS } from "./twins";
import type { TwinConfig, TwinHotspot, ViewerMode } from "./twins";

const cls = (...parts: (string | false | null | undefined)[]): string =>
  parts.filter(Boolean).join(" ");

function HotspotMarker({ hotspot, onClick }: { hotspot: TwinHotspot; onClick: () => void }) {
  return (
    <Html position={hotspot.position} center distanceFactor={13} zIndexRange={[20, 0]}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className="pointer-events-auto flex cursor-pointer flex-col items-center gap-1 outline-none"
        aria-label={`Read the evidence behind ${hotspot.name}`}
      >
        <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-gold-200/90 bg-gold-400 shadow-[0_0_14px_rgba(189,147,55,0.85)]">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300/40" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-ink-950" />
        </span>
        <span className="whitespace-nowrap rounded-full bg-ink-950/85 px-2 py-0.5 text-[9px] font-semibold text-gold-200 ring-1 ring-gold-300/30 backdrop-blur">
          {hotspot.name}
        </span>
      </button>
    </Html>
  );
}

function Scene({
  twin,
  mode,
  light,
  autoRotate,
  controlsRef,
  tourIndex,
  advanceTour,
  endTour,
  onSelectHotspot,
}: {
  twin: TwinConfig;
  mode: ViewerMode;
  light: number;
  autoRotate: boolean;
  controlsRef: MutableRefObject<OrbitControlsImpl | null>;
  tourIndex: number | null;
  advanceTour: (i: number) => void;
  endTour: () => void;
  onSelectHotspot: (h: TwinHotspot | null) => void;
}) {
  const { camera } = useThree();
  const anim = useRef<{ raf: number; timeout: number }>({ raf: 0, timeout: 0 });

  const cancel = useCallback(() => {
    cancelAnimationFrame(anim.current.raf);
    window.clearTimeout(anim.current.timeout);
    anim.current = { raf: 0, timeout: 0 };
  }, []);

  const flyTo = useCallback(
    (pos: [number, number, number], target: [number, number, number], done?: () => void) => {
      cancel();
      const fromP = camera.position.clone();
      const toP = new THREE.Vector3(...pos);
      const fromT = controlsRef.current?.target.clone() ?? new THREE.Vector3();
      const toT = new THREE.Vector3(...target);
      const dur = 2100;
      const start = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / dur);
        const e = 1 - Math.pow(1 - k, 3);
        camera.position.lerpVectors(fromP, toP, e);
        if (controlsRef.current) {
          controlsRef.current.target.lerpVectors(fromT, toT, e);
          controlsRef.current.update();
        }
        if (k < 1) anim.current.raf = requestAnimationFrame(step);
        else done?.();
      };
      anim.current.raf = requestAnimationFrame(step);
    },
    [camera, controlsRef, cancel],
  );

  // cinematic intro frame
  useEffect(() => {
    camera.position.set(...twin.introFrom);
    controlsRef.current?.target.set(...twin.defaultTarget);
    controlsRef.current?.update();
    flyTo(twin.defaultPosition, twin.defaultTarget);
    return cancel;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // guided tour
  useEffect(() => {
    if (tourIndex === null) return;
    const stop = twin.tour[tourIndex];
    if (!stop) return;
    flyTo(stop.position, stop.target, () => {
      anim.current.timeout = window.setTimeout(() => {
        if (tourIndex + 1 < twin.tour.length) advanceTour(tourIndex + 1);
        else endTour();
      }, 2400);
    });
    return cancel;
  }, [tourIndex, twin, flyTo, advanceTour, endTour, cancel]);

  // reset camera event
  useEffect(() => {
    const reset = () => flyTo(twin.defaultPosition, twin.defaultTarget);
    window.addEventListener("ha-reset-camera", reset);
    return () => {
      window.removeEventListener("ha-reset-camera", reset);
      cancel();
    };
  }, [flyTo, twin, cancel]);

  const showAnnotations = mode === "reconstructed" || mode === "compare";

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[14, 18, 8]}
        intensity={light}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-10, 6, -8]} intensity={light * 0.35} color="#e0a15e" />
      <pointLight position={[0, 8, 0]} intensity={light * 0.5} color="#f0ddb0" />
      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.08}
        autoRotate={autoRotate}
        autoRotateSpeed={0.9}
        minDistance={twin.minDistance}
        maxDistance={twin.maxDistance}
        maxPolarAngle={Math.PI / 2.05}
        target={twin.defaultTarget}
      />
      {twin.model === "nalanda" ? <NalandaModel mode={mode} /> : <KonarkModel mode={mode} />}

      {showAnnotations &&
        twin.hotspots.map((h) => <HotspotMarker key={h.id} hotspot={h} onClick={() => onSelectHotspot(h)} />)}
    </>
  );
}

const LOADING_STEPS = [
  "Loading geometry",
  "Compiling materials",
  "Warming environment",
  "Placing annotations",
];

export function Viewer3D({ monumentId = "konark" }: { monumentId?: string }) {
  const twin = TWINS[monumentId] ?? TWINS.konark;
  const wrapRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<ViewerMode>("reconstructed");
  const [light, setLight] = useState(1.4);
  const [autoRotate, setAutoRotate] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [selected, setSelected] = useState<TwinHotspot | null>(null);
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [preparing, setPreparing] = useState(true);
  const [preparingHidden, setPreparingHidden] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // branded loading sequence
  useEffect(() => {
    let s = 0;
    const iv = window.setInterval(() => {
      s += 1;
      setLoadingStep(Math.min(s, LOADING_STEPS.length));
      if (s >= LOADING_STEPS.length) {
        window.clearInterval(iv);
        window.setTimeout(() => setPreparing(false), 160);
      }
    }, 430);
    return () => window.clearInterval(iv);
  }, [monumentId]);

  useEffect(() => {
    if (!preparing) {
      const t = window.setTimeout(() => setPreparingHidden(true), 700);
      return () => window.clearTimeout(t);
    }
  }, [preparing]);

  // reset transient state when the monument changes
  useEffect(() => {
    setMode("reconstructed");
    setTourIndex(null);
    setSelected(null);
    setLoadingStep(0);
  }, [monumentId]);

  const reset = () => {
    setTourIndex(null);
    setSelected(null);
    window.dispatchEvent(new CustomEvent("ha-reset-camera"));
  };

  const setViewMode = (m: ViewerMode) => {
    setMode(m);
    setTourIndex(null);
    if (m === "present") setSelected(null);
  };

  const startTour = () => {
    setSelected(null);
    setTourIndex(0);
  };

  const advanceTour = useCallback((i: number) => setTourIndex(i), []);
  const endTour = useCallback(() => setTourIndex(null), []);

  const toggleFullscreen = () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      setFullscreen(false);
    } else {
      void el.requestFullscreen();
      setFullscreen(true);
    }
  };

  const MODES: { id: ViewerMode; label: string }[] = [
    { id: "present", label: "Present" },
    { id: "reconstructed", label: "Reconstructed" },
    { id: "compare", label: "Compare" },
  ];

  return (
    <div
      ref={wrapRef}
      className="relative h-[560px] overflow-hidden rounded-2xl border border-sand-100/10 bg-ink-900 md:h-[640px]"
    >
      <Canvas key={monumentId} shadows camera={{ position: twin.introFrom, fov: 45 }}>
        <Suspense fallback={null}>
          <Scene
            twin={twin}
            mode={mode}
            light={light}
            autoRotate={autoRotate}
            controlsRef={controlsRef}
            tourIndex={tourIndex}
            advanceTour={advanceTour}
            endTour={endTour}
            onSelectHotspot={(h) => setSelected(h ?? selected)}
          />
        </Suspense>
      </Canvas>

      {/* ===== mode switch ===== */}
      <div className="absolute left-1/2 top-3 z-20 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-sand-100/15 bg-ink-950/75 p-1 backdrop-blur">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setViewMode(m.id)}
            className={cls(
              "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
              mode === m.id ? "bg-gold-400 text-ink-950" : "text-sand-300 hover:text-sand-100",
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* ===== top bar ===== */}
      <div className="absolute left-3 right-3 top-14 z-20 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 rounded-full bg-terra-500/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-sand-50 backdrop-blur">
          <Zap size={12} /> Demo digital twin
        </span>
        <div className="flex flex-wrap gap-2">
          {tourIndex !== null ? (
            <span className="flex items-center gap-2 rounded-full border border-gold-300/50 bg-gold-400/15 px-3 py-1.5 text-xs text-gold-200 backdrop-blur">
              <Clapperboard size={13} />
              Tour {tourIndex + 1} / {twin.tour.length}
              <button onClick={endTour} className="cursor-pointer font-semibold text-gold-100 hover:text-sand-50">
                End
              </button>
            </span>
          ) : (
            <button
              onClick={startTour}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-gold-300/40 bg-gold-400/10 px-3 py-1.5 text-xs text-gold-200 backdrop-blur hover:bg-gold-400/20"
            >
              <Clapperboard size={13} /> Cinematic tour
            </button>
          )}
          <button
            onClick={() => setAutoRotate((v) => !v)}
            className={cls(
              "flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs backdrop-blur",
              autoRotate
                ? "border-gold-300/50 bg-gold-400/15 text-gold-200"
                : "border-sand-100/15 bg-ink-950/60 text-sand-300",
            )}
          >
            <SunIcon size={13} /> Auto-rotate {autoRotate ? "on" : "off"}
          </button>
          <button
            onClick={toggleFullscreen}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-sand-100/15 bg-ink-950/60 px-3 py-1.5 text-xs text-sand-200 backdrop-blur hover:text-gold-200"
          >
            {fullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            {fullscreen ? "Exit" : "Fullscreen"}
          </button>
        </div>
      </div>

      {/* ===== bottom bar ===== */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-full bg-ink-950/70 px-4 py-2 backdrop-blur">
          <SunIcon size={14} className="text-gold-300" />
          <input
            type="range"
            min={0.3}
            max={2.6}
            step={0.05}
            value={light}
            onChange={(e) => setLight(Number(e.target.value))}
            className="h-1 w-28 cursor-pointer appearance-none rounded-full bg-sand-100/25 accent-[#bd9337]"
            aria-label="Lighting intensity"
          />
          <span className="text-[11px] text-sand-300">Lighting</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-sand-100/15 bg-ink-950/60 px-3 py-2 text-xs text-sand-200 backdrop-blur hover:border-gold-300/50 hover:text-gold-200"
          >
            <RefreshCw size={13} /> Reset camera
          </button>
          <button
            onClick={toggleFullscreen}
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-xs font-semibold text-ink-950 hover:bg-gold-300"
          >
            <Focus size={13} /> Fullscreen
          </button>
        </div>
      </div>

      {/* ===== hint + disclaimer ===== */}
      <div className="pointer-events-none absolute bottom-16 left-3 hidden max-w-xs z-20 md:block">
        <div className="rounded-xl border border-sand-100/10 bg-ink-950/70 p-3 text-[11px] leading-relaxed text-sand-300 backdrop-blur">
          <span className="font-semibold text-gold-300">Drag</span> to rotate ·{" "}
          <span className="font-semibold text-gold-300">Scroll</span> to zoom ·{" "}
          <span className="font-semibold text-gold-300">Right-drag</span> to pan.
          {mode !== "present" && (
            <span className="mt-1.5 block text-sand-400">
              Tap a gold marker to read the evidence behind that component.
            </span>
          )}
          <div className="mt-1.5 text-sand-500">{twin.disclaimer}</div>
        </div>
      </div>

      {/* ===== selected hotspot card ===== */}
      {selected && (
        <div className="absolute bottom-16 right-3 z-30 w-72 max-w-[calc(100%-1.5rem)] rounded-xl border border-gold-300/25 bg-ink-950/85 p-4 shadow-2xl backdrop-blur">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-gold-400">Evidence · {selected.evidenceLevel}</div>
              <h4 className="mt-0.5 font-serif text-lg leading-snug text-sand-50">{selected.name}</h4>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="cursor-pointer rounded-full p-1 text-sand-400 hover:text-sand-100"
              aria-label="Close evidence card"
            >
              <X size={15} />
            </button>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span
              className={cls(
                "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                selected.evidenceLevel === "Verified"
                  ? "bg-verified/15 text-verified"
                  : selected.evidenceLevel === "Inferred"
                    ? "bg-inferred/15 text-inferred"
                    : "bg-speculative/15 text-speculative",
              )}
            >
              {selected.evidenceLevel}
            </span>
            <span className="rounded-full bg-sand-100/10 px-2 py-0.5 text-[10px] font-semibold text-sand-200">
              {selected.confidence}% confidence
            </span>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-sand-300">{selected.function}</p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-sand-400">
            <span className="font-semibold text-sand-200">Condition — </span>
            {selected.condition}
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-sand-400">
            <span className="font-semibold text-sand-200">Evidence — </span>
            {selected.evidence}
          </p>
        </div>
      )}

      {/* ===== loading overlay ===== */}
      <div
        className={cls(
          "absolute inset-0 z-40 flex flex-col items-center justify-center bg-ink-950/95 text-center transition-opacity duration-700",
          preparingHidden ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-400">
          <Box size={14} /> HeritageAI
        </div>
        <h3 className="mt-3 font-serif text-2xl text-sand-50 md:text-3xl">Preparing Digital Twin</h3>
        <p className="mt-2 max-w-sm text-sm text-sand-400">
          Assembling the {twin.shortName} reconstruction, materials and evidence annotations…
        </p>
        <ul className="mt-5 space-y-1.5 text-left text-sm">
          {LOADING_STEPS.map((s, i) => (
            <li
              key={s}
              className={cls(
                "flex items-center gap-2 transition-colors",
                i <= loadingStep ? "text-sand-200" : "text-sand-500",
              )}
            >
              {i < loadingStep ? (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold-400 text-[9px] text-ink-950">✓</span>
              ) : i === loadingStep ? (
                <Loader2 size={15} className="animate-spin text-gold-300" />
              ) : (
                <span className="h-4 w-4 rounded-full border border-sand-100/20" />
              )}
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
