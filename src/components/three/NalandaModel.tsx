import { useMemo } from "react";
import type { ViewerMode } from "../../lib/data/twins";

const BRICK = "#a55a36";
const BRICK_DARK = "#7c4226";
const BRICK_DEEP = "#5b2f1c";
const PLASTER = "#d8c69a";
const GOLD = "#d2ac53";
const EARTH = "#8a7450";

type Form = "present" | "reconstructed";

/**
 * Procedural demo twin of the Nalanda Mahavihara: brick monasteries, the
 * Stupa of Sariputra, lecture halls, votive stupas and the sacred tank.
 * `form` switches each structure between its excavated ruins and its
 * probable reconstructed volume. Clearly a prototype, not measured capture.
 */
function BrickBlock({ position, size, rough = 0.92 }: { position: [number, number, number]; size: [number, number, number]; rough?: number }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={BRICK} roughness={rough} flatShading />
    </mesh>
  );
}

function Stupa({ form }: { form: Form }) {
  return (
    <group position={[0, 0, -5]}>
      {/* grand base platform */}
      <BrickBlock position={[0, 0.5, 0]} size={[11, 1, 11]} rough={0.9} />
      <mesh position={[0, 1.02, 0]} receiveShadow>
        <boxGeometry args={[11.4, 0.12, 11.4]} />
        <meshStandardMaterial color={BRICK_DARK} roughness={0.9} />
      </mesh>

      {/* terrace 1 */}
      <BrickBlock position={[0, 1.75, 0]} size={[8.6, 1.3, 8.6]} />
      {/* terrace 2 with niches */}
      <BrickBlock position={[0, 3.0, 0]} size={[6.8, 1.2, 6.8]} />
      <mesh position={[0, 3.62, 3.4]}>
        <boxGeometry args={[5.2, 0.4, 0.18]} />
        <meshStandardMaterial color={BRICK_DEEP} roughness={1} />
      </mesh>
      {/* terrace 3 */}
      <BrickBlock position={[0, 4.2, 0]} size={[5.2, 1.1, 5.2]} />

      {/* stairway on south face */}
      <mesh position={[0, 1.35, 4.7]} castShadow>
        <boxGeometry args={[3.4, 1.7, 0.6]} />
        <meshStandardMaterial color={BRICK_DARK} roughness={0.95} />
      </mesh>

      {form === "reconstructed" ? (
        <group>
          {/* upper tower tiers */}
          <BrickBlock position={[0, 5.6, 0]} size={[4, 1.4, 4]} />
          <BrickBlock position={[0, 7.0, 0]} size={[3.1, 1.3, 3.1]} />
          <BrickBlock position={[0, 8.3, 0]} size={[2.3, 1.1, 2.3]} />
          {/* drum + harmika + umbrella */}
          <mesh position={[0, 9.4, 0]} castShadow>
            <cylinderGeometry args={[0.95, 1.1, 1, 20]} />
            <meshStandardMaterial color={PLASTER} roughness={0.75} />
          </mesh>
          <mesh position={[0, 10.1, 0]}>
            <boxGeometry args={[1.2, 0.4, 1.2]} />
            <meshStandardMaterial color={PLASTER} roughness={0.75} />
          </mesh>
          <mesh position={[0, 10.6, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.6, 8]} />
            <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 11, 0]} castShadow>
            <coneGeometry args={[1.3, 0.55, 3, 1, true]} />
            <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      ) : (
        <group>
          {/* ruined crown: rough broken top with exposed brick */}
          <mesh position={[0, 5.0, 0]}>
            <boxGeometry args={[4.4, 0.5, 4.4]} />
            <meshStandardMaterial color={BRICK_DEEP} roughness={1} />
          </mesh>
          <mesh position={[0, 5.3, 0]} rotation={[0, 0.4, 0.06]}>
            <boxGeometry args={[1.8, 0.35, 1.8]} />
            <meshStandardMaterial color={BRICK_DARK} roughness={1} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function MonasteryBlock({ form, position, shrine = true }: { form: Form; position: [number, number, number]; shrine?: boolean }) {
  return (
    <group position={position}>
      {/* plinth */}
      <BrickBlock position={[0, 0.25, 0]} size={[16, 0.5, 14]} rough={0.9} />

      {/* outer walls with corner pilasters */}
      <BrickBlock position={[0, 0.95, 6.9]} size={[16, 1.4, 0.5]} />
      <BrickBlock position={[0, 0.95, -6.9]} size={[16, 1.4, 0.5]} />
      <BrickBlock position={[-7.9, 0.95, 0]} size={[0.5, 1.4, 14]} />
      <BrickBlock position={[7.9, 0.95, 0]} size={[0.5, 1.4, 14]} />

      {/* cell rows around inner courtyard */}
      {[-7, -3.5, 0, 3.5, 7].map((cx, i) => (
        <BrickBlock key={i} position={[cx, 0.95, 3.4]} size={[0.8, 1.4, 6]} />
      ))}
      {[-7, -3.5, 0, 3.5, 7].map((cx, i) => (
        <BrickBlock key={i} position={[cx, 0.95, -3.4]} size={[0.8, 1.4, 6]} />
      ))}

      {/* inner courtyard floor */}
      <mesh position={[0, 0.55, 0]} receiveShadow>
        <boxGeometry args={[12, 0.1, 9.6]} />
        <meshStandardMaterial color={EARTH} roughness={1} />
      </mesh>

      {/* central shrine in courtyard */}
      {shrine && (
        <group position={[0, 0.5, 0]}>
          <BrickBlock position={[0, 0.6, 0]} size={[3.6, 1.2, 3.6]} />
          {form === "reconstructed" && (
            <group>
              <BrickBlock position={[0, 1.9, 0]} size={[2.6, 1.3, 2.6]} />
              <mesh position={[0, 2.8, 0]} castShadow>
                <coneGeometry args={[1.5, 1.1, 4, 1, true]} />
                <meshStandardMaterial color={PLASTER} roughness={0.75} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* second storey when reconstructed */}
      {form === "reconstructed" && (
        <group>
          <BrickBlock position={[0, 1.75, 6.9]} size={[16, 1.3, 0.5]} />
          <BrickBlock position={[0, 1.75, -6.9]} size={[16, 1.3, 0.5]} />
          <BrickBlock position={[-7.9, 1.75, 0]} size={[0.5, 1.3, 14]} />
          <BrickBlock position={[7.9, 1.75, 0]} size={[0.5, 1.3, 14]} />
          {[-7, -3.5, 0, 3.5, 7].map((cx, i) => (
            <BrickBlock key={i} position={[cx, 1.75, 3.4]} size={[0.8, 1.3, 6]} />
          ))}
          {[-7, -3.5, 0, 3.5, 7].map((cx, i) => (
            <BrickBlock key={i} position={[cx, 1.75, -3.4]} size={[0.8, 1.3, 6]} />
          ))}
          {/* roof deck */}
          <mesh position={[0, 2.5, 0]} receiveShadow>
            <boxGeometry args={[15, 0.16, 13]} />
            <meshStandardMaterial color={BRICK_DARK} roughness={0.95} />
          </mesh>
        </group>
      )}

      {/* doorway marks on east wall (towards stupa) */}
      {[2.5, 0, -2.5].map((dy, i) => (
        <mesh key={i} position={[7.96, 0.95, dy]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[1.4, 1.5, 0.06]} />
          <meshStandardMaterial color={BRICK_DEEP} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function LectureHall({ form, position }: { form: Form; position: [number, number, number] }) {
  const pillarY = form === "reconstructed" ? 2.2 : 0.7;
  return (
    <group position={position}>
      <BrickBlock position={[0, 0.2, 0]} size={[10, 0.4, 7]} rough={0.9} />
      {/* pillars */}
      {[-3.4, 0, 3.4].map((px) =>
        [-2, 0, 2].map((pz, j) => (
          <mesh key={`${px}-${j}`} position={[px, pillarY / 2, pz]} castShadow>
            <cylinderGeometry args={[0.22, 0.26, pillarY, 8]} />
            <meshStandardMaterial color={BRICK_DARK} roughness={0.9} />
          </mesh>
        )),
      )}
      {form === "reconstructed" && (
        <mesh position={[0, 2.55, 0]} receiveShadow>
          <boxGeometry args={[9.4, 0.25, 6.4]} />
          <meshStandardMaterial color={BRICK} roughness={0.85} />
        </mesh>
      )}
    </group>
  );
}

function VotiveStupas({ form }: { form: Form }) {
  const rows = [-6.5, -5.2, -3.9, -2.6];
  return (
    <group position={[14, 0, 6]}>
      {rows.map((rz, i) => (
        <group key={i}>
          {[-3, 0, 3].map((rx, j) => {
            const r = 0.42;
            return (
              <mesh key={j} position={[rx, r, rz]} castShadow>
                <sphereGeometry args={[r, 14, 10]} />
                <meshStandardMaterial color={form === "present" ? BRICK_DEEP : PLASTER} roughness={0.95} flatShading />
              </mesh>
            );
          })}
        </group>
      ))}
      {form === "reconstructed" &&
        rows.map((rz, i) => (
          <group key={`u${i}`}>
            {[-3, 0, 3].map((rx, j) => (
              <mesh key={j} position={[rx, 1.0, rz]}>
                <coneGeometry args={[0.16, 0.3, 3, 1, true]} />
                <meshStandardMaterial color={GOLD} metalness={0.4} roughness={0.5} />
              </mesh>
            ))}
          </group>
        ))}
    </group>
  );
}

function Tank({ form }: { form: Form }) {
  return (
    <group position={[-4, 0, 12]}>
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <boxGeometry args={[10, 0.7, 7]} />
        <meshStandardMaterial color="#5a6a8a" roughness={0.15} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.2, 6.2]} />
        <meshStandardMaterial color="#4e6a94" roughness={0.1} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9.2, 6.2]} />
        <meshStandardMaterial color="#8fb0d6" roughness={0.08} transparent opacity={form === "present" ? 0.15 : 0.25} metalness={0.4} />
      </mesh>
      {/* stone edge */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[10.4, 0.18, 7.4]} />
        <meshStandardMaterial color={BRICK_DARK} roughness={0.9} />
      </mesh>
    </group>
  );
}

function Pathways() {
  return (
    <group>
      <mesh position={[0, 0.02, 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 16]} />
        <meshStandardMaterial color="#b6a06f" roughness={1} />
      </mesh>
      <mesh position={[-14, 0.02, 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 8]} />
        <meshStandardMaterial color="#a08a5c" roughness={1} />
      </mesh>
      <mesh position={[14, 0.02, 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 8]} />
        <meshStandardMaterial color="#a08a5c" roughness={1} />
      </mesh>
      <mesh position={[6, 0.02, 9]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 5]} />
        <meshStandardMaterial color="#b6a06f" roughness={1} />
      </mesh>
    </group>
  );
}

function Trees() {
  const spots: [number, number][] = [
    [-18, -2],
    [-18, 6],
    [18, -2],
    [18, 6],
    [-16, 13],
    [16, 13],
    [-19, -8],
    [19, -8],
  ];
  return (
    <group>
      {spots.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.26, 1.8, 7]} />
            <meshStandardMaterial color="#5c4727" roughness={1} />
          </mesh>
          <mesh position={[0, 2.3, 0]} castShadow>
            <coneGeometry args={[1.1 + (i % 3) * 0.3, 1.7, 8]} />
            <meshStandardMaterial color="#4e6b3c" roughness={1} flatShading />
          </mesh>
          <mesh position={[0.35, 1.7, 0.2]} castShadow>
            <coneGeometry args={[0.6, 1, 7]} />
            <meshStandardMaterial color="#5f7d47" roughness={1} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function NalandaModel({ mode }: { mode: ViewerMode }) {
  const formFor = useMemo(() => {
    if (mode === "present") return () => "present" as Form;
    if (mode === "reconstructed") return () => "reconstructed" as Form;
    return (x: number) => (x < 0 ? "present" : "reconstructed") as Form;
  }, [mode]);

  return (
    <group>
      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[70, 70]} />
        <meshStandardMaterial color="#7c6a48" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} receiveShadow>
        <circleGeometry args={[20, 64]} />
        <meshStandardMaterial color="#8a7450" roughness={1} />
      </mesh>

      <Stupa form={formFor(0)} />

      {/* monastery blocks on either side */}
      <MonasteryBlock form={formFor(-14)} position={[-14, 0, 2]} />
      <MonasteryBlock form={formFor(14)} position={[14, 0, 2]} shrine />

      {/* lecture halls */}
      <LectureHall form={formFor(6)} position={[6, 0, 9]} />
      <LectureHall form={formFor(-6)} position={[-6, 0, 9]} />

      <VotiveStupas form={formFor(14)} />
      <Tank form={formFor(-4)} />
      <Pathways />
      <Trees />

      {/* compare-mode divider line at x = 0 */}
      {mode === "compare" && (
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.12, 34]} />
          <meshStandardMaterial color={GOLD} roughness={0.4} metalness={0.3} />
        </mesh>
      )}
    </group>
  );
}
