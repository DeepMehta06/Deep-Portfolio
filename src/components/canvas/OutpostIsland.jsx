import React, { useRef, useLayoutEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function OutpostIsland({ onSelectStation }) {
  const groupRef = useRef();
  const { scene } = useGLTF('/models/outpost.glb');

  useLayoutEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        if (child.material) {
          child.material.roughness = THREE.MathUtils.clamp(child.material.roughness ?? 0.8, 0.6, 0.9);
          child.material.metalness = THREE.MathUtils.clamp(child.material.metalness ?? 0.2, 0.1, 0.35);
          child.material.envMapIntensity = 0.8;
          child.material.needsUpdate = true;
        }
      }
    });
  }, [scene]);

  // Gentle zero-g levitation
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.65) * 0.07;
      groupRef.current.rotation.z = Math.sin(t * 0.4) * 0.012;
      groupRef.current.rotation.x = Math.cos(t * 0.35) * 0.008;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Scaled Outpost Base Asset */}
      <primitive
        object={scene}
        scale={3.6}
        position={[0, 0, 0]}
        rotation={[0, -0.35, 0]}
      />
    </group>
  );
}

useGLTF.preload('/models/outpost.glb');
