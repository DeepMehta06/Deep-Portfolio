import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function LightingRig() {
  const beaconLightRef = useRef();
  const windowLightRef = useRef();
  const islandLightsRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Pulse beacon light with organic breathing rhythm
    if (beaconLightRef.current) {
      beaconLightRef.current.intensity = 4.2 + Math.sin(t * 2.4) * 1.6;
    }

    // Micro-flicker on interior habitat windows (voltage variance simulation)
    if (windowLightRef.current) {
      windowLightRef.current.intensity = 3.6 + Math.sin(t * 7.5) * 0.18 + Math.cos(t * 11.2) * 0.12;
    }

    // Synchronize local practical lights with island zero-g levitation
    if (islandLightsRef.current) {
      islandLightsRef.current.position.y = Math.sin(t * 0.65) * 0.07;
      islandLightsRef.current.rotation.z = Math.sin(t * 0.4) * 0.012;
      islandLightsRef.current.rotation.x = Math.cos(t * 0.35) * 0.008;
    }
  });

  return (
    <>
      {/* 1. Cold Moon / Deep Space Key Light */}
      <directionalLight
        position={[-6, 11, -5]}
        intensity={2.2}
        color="#8aa8d8"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={30}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0008}
      />

      {/* 2. Deep Celestial Indigo Hemisphere Fill */}
      <hemisphereLight
        skyColor="#151d38"
        groundColor="#050711"
        intensity={1.1}
      />

      {/* 3. Violet Rim Grazing Light (backlit rim for crystals and terrain silhouette) */}
      <directionalLight
        position={[7, 5, -8]}
        intensity={3.8}
        color="#a855f7"
      />

      {/* 4. Cyan Sub-Nebula Uplight */}
      <directionalLight
        position={[-4, -6, 5]}
        intensity={1.4}
        color="#1e3a8a"
      />

      {/* 5. Local Practical Lights (Parented to Island Movement) */}
      <group ref={islandLightsRef}>
        {/* Observatory Dome Warm Amber Glow */}
        <pointLight
          position={[-0.1, 1.8, -0.9]}
          color="#ffaa22"
          intensity={5.2}
          distance={4.5}
          decay={2}
        />
        {/* Observatory Cyan Portal Light */}
        <pointLight
          position={[-0.05, 1.1, -0.55]}
          color="#00f2fe"
          intensity={2.2}
          distance={2.0}
          decay={2}
        />

        {/* Science Habitat Modular Windows */}
        <pointLight
          ref={windowLightRef}
          position={[0.55, 0.45, 0.55]}
          color="#ff9f1c"
          intensity={3.8}
          distance={3.8}
          decay={2}
        />

        {/* Expedition Field Tent Interior Glow */}
        <pointLight
          position={[1.9, 0.35, -0.15]}
          color="#ff8800"
          intensity={4.2}
          distance={3.2}
          decay={2}
        />

        {/* Front Survey Beacon Lantern (Pulsing Amber-Gold) */}
        <pointLight
          ref={beaconLightRef}
          position={[-0.95, 0.1, 1.65]}
          color="#ff6600"
          intensity={4.8}
          distance={4.8}
          decay={2}
        />
        {/* Beacon Core Visible Light Sphere */}
        <mesh position={[-0.95, 0.08, 1.65]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color="#ffaa33" />
        </mesh>

        {/* Satellite Dish Indicator Beacon */}
        <pointLight
          position={[-2.1, 0.55, -0.8]}
          color="#38bdf8"
          intensity={2.0}
          distance={2.5}
          decay={2}
        />
      </group>
    </>
  );
}
