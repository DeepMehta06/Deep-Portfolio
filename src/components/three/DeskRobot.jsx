import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { pointer } from "../../world/pointer.js";

/*
  One small 3D object in an otherwise painted world.

  It earns the WebGL by doing the single thing the flat scenes cannot: it
  turns to look at you, with real shading on a real surface. Everything
  about the materials is chosen to sit inside the illustration — matte,
  unlit highlights, no reflections, no environment map, palette colours
  only — so it reads as a toy on the bench rather than a render.
*/

const CREAM = "#f3e3c6";
const CORAL = "#e8714a";
const SAGE = "#8fa998";
const TIMBER = "#b07f4f";
const INK = "#4a3f35";

function Robot() {
  const head = useRef(null);
  const body = useRef(null);
  const antenna = useRef(null);
  const target = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  useFrame((state, delta) => {
    const p = { x: pointer.x + 0.7, y: 0.1 - pointer.y };
    // The pointer is clamped so the robot never cranes right round, and
    // eased so it follows rather than snaps.
    target.current.x += (THREE.MathUtils.clamp(p.x, -1, 1) - target.current.x) * Math.min(1, delta * 3.5);
    target.current.y += (THREE.MathUtils.clamp(p.y, -1, 1) - target.current.y) * Math.min(1, delta * 3.5);

    const t = state.clock.elapsedTime;
    if (head.current) {
      head.current.rotation.y = target.current.x * 0.52;
      head.current.rotation.x = -target.current.y * 0.3 + Math.sin(t * 0.9) * 0.015;
      head.current.position.y = 0.76 + Math.sin(t * 1.3) * 0.012;
    }
    if (body.current) {
      body.current.rotation.y = target.current.x * 0.2;
      body.current.position.y = Math.sin(t * 1.3 + 0.4) * 0.01;
    }
    if (antenna.current) {
      antenna.current.rotation.z = Math.sin(t * 1.7) * 0.12;
    }
    // Guard against a zero-area canvas during layout settling.
    if (viewport.width === 0) return;
  });

  return (
    <group position={[0, -0.53, 0]} scale={1}>
      {/* body */}
      <group ref={body}>
        <mesh castShadow position={[0, 0.3, 0]}>
          <capsuleGeometry args={[0.36, 0.26, 6, 20]} />
          <meshLambertMaterial color={CREAM} />
        </mesh>
        {/* chest plate */}
        <mesh position={[0, 0.3, 0.3]}>
          <circleGeometry args={[0.15, 24]} />
          <meshLambertMaterial color={SAGE} />
        </mesh>
        <mesh position={[0, 0.3, 0.308]}>
          <ringGeometry args={[0.15, 0.175, 24]} />
          <meshBasicMaterial color={TIMBER} side={THREE.DoubleSide} />
        </mesh>

        {/* arms */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.42, 0.3, 0]} rotation={[0, 0, s * -0.3]}>
            <capsuleGeometry args={[0.075, 0.26, 4, 12]} />
            <meshLambertMaterial color={CORAL} />
          </mesh>
        ))}

        {/* feet */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.19, -0.1, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
            <capsuleGeometry args={[0.1, 0.08, 4, 12]} />
            <meshLambertMaterial color={TIMBER} />
          </mesh>
        ))}
      </group>

      {/* head */}
      <group ref={head} position={[0, 0.76, 0]}>
        <mesh>
          <sphereGeometry args={[0.33, 28, 24]} />
          <meshLambertMaterial color={CREAM} />
        </mesh>
        {/* visor */}
        <mesh position={[0, 0.01, 0.2]} rotation={[Math.PI / 2, 0, 0]} scale={[1.16, 0.78, 0.86]}>
          <sphereGeometry args={[0.215, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshLambertMaterial color={INK} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.095, 0.02, 0.336]}>
            <sphereGeometry args={[0.046, 16, 12]} />
            <meshBasicMaterial color="#ffe6b4" />
          </mesh>
        ))}
        {/* ears */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.33, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} />
            <meshLambertMaterial color={CORAL} />
          </mesh>
        ))}
        {/* antenna */}
        <group ref={antenna} position={[0, 0.3, 0]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.014, 0.014, 0.24, 8]} />
            <meshLambertMaterial color={TIMBER} />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <sphereGeometry args={[0.055, 16, 12]} />
            <meshBasicMaterial color={CORAL} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default function DeskRobot({ running = true }) {
  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.35, 3.1], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
    >
      {/* Warm key from the window side, cool fill from the room, matching
          how every painted scene on the page is lit. */}
      <ambientLight intensity={1.5} color="#fff1d8" />
      <directionalLight position={[-2.4, 2.6, 2.2]} intensity={1.9} color="#ffd9a0" />
      <directionalLight position={[2.2, 0.6, 1.4]} intensity={0.5} color="#cfe3ef" />
      <Robot />
    </Canvas>
  );
}
