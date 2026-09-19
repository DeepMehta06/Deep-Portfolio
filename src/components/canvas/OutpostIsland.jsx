import React, { useRef, useLayoutEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const HERO_MODEL_PATH = '/models/backup/hero_original.glb';

export function OutpostIsland({ onSelectStation }) {
  const groupRef = useRef();
  const { scene } = useGLTF(HERO_MODEL_PATH);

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
      <primitive
        object={scene}
        scale={3.6}
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
}

useGLTF.preload(HERO_MODEL_PATH);
