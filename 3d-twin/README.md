# HeritageAI — 3D Digital Twin

Self-contained React Three.js digital-twin viewer for two Indian monuments
(Sun Temple, Konark and Nalanda Mahavihara). Extracted from the HeritageAI SIH
prototype.

## Files

| File | Purpose |
| --- | --- |
| `Viewer3D.tsx` | The `<Viewer3D monumentId="konark" />` component — canvas, mode switch (Present / Reconstructed / Compare), evidence hotspots, cinematic tour, camera intro, fullscreen, lighting, branded loading screen. |
| `KonarkModel.tsx` | Procedural model of the Konark Sun Temple (platform, wheels, jagamohana, nata mandapa, lost vimana tower, horses, Aruna pillar). |
| `NalandaModel.tsx` | Procedural model of Nalanda (Stupa of Sariputra, two monastery blocks, lecture halls, votive stupas, sacred tank, trees). |
| `twins.ts` | Config for both monuments — `ViewerMode`, `TwinHotspot`, `TourStop`, `TwinConfig`, `TWINS`, `getTwin`. Camera defaults, hotspots and tours are driven entirely from here. |

## Dependencies

```
npm i three @react-three/fiber @react-three/drei three-stdlib lucide-react
npm i -D @types/three
```

The `three-stdlib` import is type-only (`import type { OrbitControls as OrbitControlsImpl }`) — it needs the package installed for types, but can be removed if you type `controlsRef` differently.

## Usage

```tsx
import { Viewer3D } from "./3d-twin/Viewer3D";

export function App() {
  return (
    <div className="dark">
      <Viewer3D monumentId="konark" />   {/* or "nalanda" */}
    </div>
  );
}
```

React 18/19 + a bundler with React Three Fiber 8/9. The component uses no app
data files other than `twins.ts`.

## Styling note

The overlay UI (buttons, panels, loading screen) uses Tailwind classes from the
host app's theme tokens. If you are not using that Tailwind theme, either:

1. Add the tokens to your Tailwind config / CSS:
   - colors: `ink-900/950`, `sand-50/100/200/300/400/500`, `gold-200/300/400`,
     `terra-500`, `verified`, `inferred`, `speculative`
   - fonts: `font-serif` (Cormorant Garamond), plus `animate-ping`, `animate-spin`,
     `backdrop-blur` (all standard Tailwind utilities)
2. Or replace them with plain inline styles.

The 3D scene itself (models, lights, hotspots, camera movement) is independent
of these classes and will render regardless.

## Notes

- These are **procedural demonstration twins**, not measured photogrammetry —
  clearly labelled in the UI. Swap in GLTF/GLB from photogrammetry or NeRF/
  Gaussian Splatting later while keeping the hotspot/tour/mode framework.
- Positions in `twins.ts` are world-space coordinates matching each model's
  geometry — if you edit a model, update the matching camera/hotspot positions.
