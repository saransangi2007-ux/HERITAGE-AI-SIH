import { useMemo } from "react";
import type { Vector2 } from "three";
import type { ViewerMode } from "./twins";

const STONE = "#d3ba8a";
const STONE_DARK = "#a58252";
const STONE_DEEP = "#6b5433";
const GOLD = "#d2ac53";

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.95, 0.14, 16, 40]} />
        <meshStandardMaterial color={STONE_DEEP} roughness={0.9} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.8, 0.045, 12, 36]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.85} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.24, 0.05, 12, 24]} />
        <meshStandardMaterial color={GOLD} metalness={0.4} roughness={0.5} />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <group key={i} rotation={[a, 0, 0]}>
            <mesh position={[0, 0.52, 0]}>
              <boxGeometry args={[0.05, 0.95, 0.1]} />
              <meshStandardMaterial color={STONE_DEEP} roughness={0.9} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Tower() {
  const points = useMemo<Vector2[]>(
    () =>
      [
        [1.55, 0],
        [1.48, 0.9],
        [1.4, 2.1],
        [1.32, 3.3],
        [1.28, 4.6],
        [1.26, 5.8],
        [1.12, 6.9],
        [0.8, 7.5],
        [0.45, 7.7],
        [0.34, 7.78],
      ].map(([x, y]) => ({ x, y }) as unknown as Vector2),
    [],
  );
  return (
    <group position={[0, 0.8, 0]}>
      <mesh position={[0, 4, 0]}>
        <latheGeometry args={[points, 18]} />
        <meshStandardMaterial color={STONE} roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0, 7.95, 0]}>
        <cylinderGeometry args={[0.36, 0.45, 0.5, 20]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.8} />
      </mesh>
      <mesh position={[0, 8.3, 0]}>
        <sphereGeometry args={[0.28, 20, 20]} />
        <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 8.62, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
        <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Mandapa({ position, tiers, width, height }: { position: [number, number, number]; tiers: number; width: number; height: number }) {
  const step = width / tiers;
  return (
    <group position={position}>
      {Array.from({ length: tiers }).map((_, i) => {
        const w = width - i * step;
        return (
          <mesh key={i} position={[0, height / 2 + i * height, 0]}>
            <boxGeometry args={[w, height, w]} />
            <meshStandardMaterial color={i % 2 === 0 ? STONE : STONE_DARK} roughness={0.85} flatShading />
          </mesh>
        );
      })}
      <mesh position={[0, height * tiers + 0.15, 0]}>
        <boxGeometry args={[width - tiers * step * 0.7, 0.3, width - tiers * step * 0.7]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.8} />
      </mesh>
    </group>
  );
}

export function KonarkModel({ mode = "reconstructed" }: { mode?: ViewerMode }) {
  const showLost = mode === "reconstructed" || mode === "compare";
  return (
    <group>
      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#9c7f53" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[15, 64]} />
        <meshStandardMaterial color="#c9b98d" roughness={0.95} />
      </mesh>

      {/* platform */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[14.6, 0.9, 5.4]} />
        <meshStandardMaterial color={STONE} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <boxGeometry args={[14.6, 0.18, 5.4]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.8} />
      </mesh>

      {/* wheels — six each side */}
      {Array.from({ length: 6 }).map((_, i) => {
        const z = -3.4 + i * 1.36;
        return (
          <group key={`l${i}`}>
            <Wheel position={[-6.4, 0.95, z]} />
            <Wheel position={[6.4, 0.95, z]} />
          </group>
        );
      })}

      {/* rear steps mass */}
      <mesh position={[-5.6, 1.5, 0]} castShadow>
        <boxGeometry args={[2.6, 2.2, 4.6]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.9} />
      </mesh>

      {/* main tower */}
      {showLost && <Tower />}

      {/* jagamohana */}
      <Mandapa position={[4.0, 1.35, 0]} tiers={5} width={4.6} height={0.62} />

      {/* nata mandapa (front, open hall) */}
      <group position={[5.6, 0.8, 0]}>
        {[[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9], [0, 0]].map(([x, z], i) => (
          <mesh key={i} position={[x, 1.05, z]} castShadow>
            <cylinderGeometry args={[0.12, 0.14, 2.1, 10]} />
            <meshStandardMaterial color={STONE_DARK} roughness={0.85} />
          </mesh>
        ))}
        {showLost && (
          <>
            <mesh position={[0, 2.2, 0]} castShadow>
              <boxGeometry args={[3.2, 0.22, 3.2]} />
              <meshStandardMaterial color={STONE} roughness={0.85} />
            </mesh>
            <mesh position={[0, 2.5, 0]}>
              <boxGeometry args={[2.2, 0.35, 2.2]} />
              <meshStandardMaterial color={GOLD} roughness={0.5} metalness={0.4} />
            </mesh>
          </>
        )}
      </group>

      {/* stylised rearing horses at the front */}
      {showLost &&
        [-1.6, 1.4].map((x, i) => (
          <group key={i} position={[8.0, 0.8, x]} rotation={[0, -0.5, 0]}>
            <mesh position={[0, 1.3, 0]} rotation={[0, 0, -0.7]}>
              <capsuleGeometry args={[0.22, 1.1, 8, 12]} />
              <meshStandardMaterial color="#5c4727" roughness={0.9} />
            </mesh>
            <mesh position={[0.4, 2.35, 0]} rotation={[0, 0, 0.5]}>
              <capsuleGeometry args={[0.16, 0.8, 8, 12]} />
              <meshStandardMaterial color="#5c4727" roughness={0.9} />
            </mesh>
            <mesh position={[0.85, 2.95, 0]}>
              <boxGeometry args={[0.34, 0.24, 0.24]} />
              <meshStandardMaterial color="#5c4727" roughness={0.9} />
            </mesh>
          </group>
        ))}

      {/* sun disc marker on tower crown */}
      {showLost && (
        <mesh position={[0, 9.1, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.06, 24]} />
          <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.3} />
        </mesh>
      )}

      {/* aruna pillar */}
      {showLost && (
        <>
          <mesh position={[8.9, 2.4, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.24, 3.2, 12]} />
            <meshStandardMaterial color={STONE} roughness={0.85} />
          </mesh>
          <mesh position={[8.9, 4.1, 0]}>
            <sphereGeometry args={[0.22, 14, 14]} />
            <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.4} />
          </mesh>
        </>
      )}
    </group>
  );
}
