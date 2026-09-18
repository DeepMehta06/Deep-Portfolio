import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Procedural Crystal Spire geometry
const crystalClusters = [
  // Cluster 1: Around front-left rim (near beacon)
  { pos: [-1.8, -0.15, 1.4], rot: [0.1, 0.4, -0.15], scale: [0.14, 0.8, 0.14] },
  { pos: [-1.95, -0.18, 1.25], rot: [-0.15, 0.2, -0.2], scale: [0.1, 0.6, 0.1] },
  { pos: [-1.65, -0.12, 1.5], rot: [0.2, 0.8, -0.08], scale: [0.12, 0.5, 0.12] },

  // Cluster 2: Near satellite dish (left rim)
  { pos: [-2.5, 0.1, -0.3], rot: [0.1, 0.1, -0.25], scale: [0.15, 0.85, 0.15] },
  { pos: [-2.65, 0.05, -0.5], rot: [0.2, 0.5, -0.3], scale: [0.11, 0.65, 0.11] },
  { pos: [-2.35, 0.12, -0.15], rot: [-0.1, 0.3, -0.15], scale: [0.13, 0.55, 0.13] },

  // Cluster 3: Flanking observatory hill (center left)
  { pos: [-0.9, 0.85, -1.2], rot: [-0.2, 0.6, 0.15], scale: [0.16, 1.05, 0.16] },
  { pos: [-0.75, 0.75, -1.4], rot: [-0.1, 0.2, 0.1], scale: [0.12, 0.75, 0.12] },
  { pos: [-1.05, 0.9, -1.0], rot: [-0.25, 0.8, 0.2], scale: [0.13, 0.65, 0.13] },

  // Cluster 4: Flanking observatory hill (center right)
  { pos: [0.85, 0.8, -1.15], rot: [-0.15, -0.5, -0.18], scale: [0.16, 1.1, 0.16] },
  { pos: [1.05, 0.7, -1.3], rot: [-0.25, -0.3, -0.22], scale: [0.12, 0.8, 0.12] },
  { pos: [0.7, 0.85, -0.95], rot: [-0.1, -0.7, -0.12], scale: [0.14, 0.7, 0.14] },

  // Cluster 5: Right rim near tent
  { pos: [2.5, 0.05, 0.5], rot: [0.15, -0.4, 0.25], scale: [0.15, 0.85, 0.15] },
  { pos: [2.65, 0.0, 0.3], rot: [0.2, -0.2, 0.3], scale: [0.11, 0.65, 0.11] },
  { pos: [2.35, 0.08, 0.7], rot: [0.05, -0.6, 0.18], scale: [0.13, 0.55, 0.13] },

  // Cluster 6: Front right rim
  { pos: [1.6, -0.18, 1.8], rot: [0.25, -0.3, 0.15], scale: [0.14, 0.75, 0.14] },
  { pos: [1.8, -0.22, 1.65], rot: [0.3, -0.1, 0.2], scale: [0.1, 0.55, 0.1] },
  { pos: [1.45, -0.15, 1.95], rot: [0.18, -0.5, 0.1], scale: [0.12, 0.45, 0.12] },
];

export function Crystals() {
  const crystalsGroupRef = useRef();
  const matRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Subtle breathing pulse on crystal emissive intensity
    if (matRef.current) {
      matRef.current.emissiveIntensity = 0.85 + Math.sin(t * 1.8) * 0.25;
    }

    // Island levitation sync
    if (crystalsGroupRef.current) {
      crystalsGroupRef.current.position.y = Math.sin(t * 0.65) * 0.07;
      crystalsGroupRef.current.rotation.z = Math.sin(t * 0.4) * 0.012;
      crystalsGroupRef.current.rotation.x = Math.cos(t * 0.35) * 0.008;
    }
  });

  return (
    <group ref={crystalsGroupRef}>
      {crystalClusters.map((c, i) => (
        <mesh
          key={i}
          position={c.pos}
          rotation={c.rot}
          scale={c.scale}
          castShadow
        >
          {/* Hexagonal prism with pointed top */}
          <cylinderGeometry args={[0.02, 1, 2, 6, 1]} />
          <meshStandardMaterial
            ref={i === 0 ? matRef : undefined}
            color="#581c87"
            emissive="#a855f7"
            emissiveIntensity={0.85}
            roughness={0.25}
            metalness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}
