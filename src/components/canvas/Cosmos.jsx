import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Cosmos() {
  const starsRef = useRef();
  const dustRef = useRef();
  const nebulaRef = useRef();

  // 1. Deep space stars
  const { starPositions, starColors } = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#dbeafe'),
      new THREE.Color('#93c5fd'),
      new THREE.Color('#c084fc'),
      new THREE.Color('#e0e7ff')
    ];

    for (let i = 0; i < count; i++) {
      // Distribute stars on spherical shell around scene
      const r = THREE.MathUtils.randFloat(25, 90);
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      const phi = THREE.MathUtils.randFloat(0, Math.PI);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const col = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    return { starPositions: positions, starColors: colors };
  }, []);

  // 2. Cosmic stardust drifting near the island
  const { dustPositions, dustVelocities } = useMemo(() => {
    const count = 350;
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = THREE.MathUtils.randFloatSpread(10);
      positions[i * 3 + 1] = THREE.MathUtils.randFloat(-2, 5);
      positions[i * 3 + 2] = THREE.MathUtils.randFloatSpread(10);

      velocities.push({
        x: THREE.MathUtils.randFloatSpread(0.003),
        y: THREE.MathUtils.randFloat(0.001, 0.004),
        z: THREE.MathUtils.randFloatSpread(0.003)
      });
    }

    return { dustPositions: positions, dustVelocities: velocities };
  }, []);

  // 3. Procedural Nebula Texture (soft celestial cloud gradient)
  const nebulaTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(168, 85, 247, 0.6)');
    grad.addColorStop(0.35, 'rgba(76, 29, 149, 0.35)');
    grad.addColorStop(0.7, 'rgba(17, 24, 69, 0.15)');
    grad.addColorStop(1, 'rgba(3, 4, 11, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const tex = new THREE.CanvasTexture(canvas);
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    return tex;
  }, []);

  useFrame((state, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.003;
      starsRef.current.rotation.x += delta * 0.001;
    }

    if (dustRef.current) {
      const positions = dustRef.current.geometry.attributes.position.array;
      for (let i = 0; i < 350; i++) {
        positions[i * 3 + 1] += dustVelocities[i].y;
        positions[i * 3] += dustVelocities[i].x;
        positions[i * 3 + 2] += dustVelocities[i].z;

        // Reset if too high
        if (positions[i * 3 + 1] > 6) {
          positions[i * 3 + 1] = -2;
          positions[i * 3] = THREE.MathUtils.randFloatSpread(10);
          positions[i * 3 + 2] = THREE.MathUtils.randFloatSpread(10);
        }
      }
      dustRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (nebulaRef.current) {
      nebulaRef.current.rotation.z += delta * 0.015;
    }
  });

  return (
    <group>
      {/* Deep Space Background Sphere */}
      <mesh>
        <sphereGeometry args={[100, 32, 32]} />
        <meshBasicMaterial color="#03040B" side={THREE.BackSide} />
      </mesh>

      {/* Layered Twinkling Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={starPositions.length / 3}
            array={starPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={starColors.length / 3}
            array={starColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* Sub-Island Volumetric Nebula Cloud Glows */}
      <group ref={nebulaRef} position={[0, -1.8, 0]}>
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[14, 14]} />
          <meshBasicMaterial
            map={nebulaTexture}
            transparent
            opacity={0.55}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[1.5, -0.4, -1]} rotation={[-Math.PI / 2, 0, 0.6]}>
          <planeGeometry args={[10, 10]} />
          <meshBasicMaterial
            map={nebulaTexture}
            transparent
            opacity={0.4}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            color="#3b82f6"
          />
        </mesh>
        <mesh position={[-1.2, 0.3, 1.2]} rotation={[-Math.PI / 2, 0, -0.4]}>
          <planeGeometry args={[12, 12]} />
          <meshBasicMaterial
            map={nebulaTexture}
            transparent
            opacity={0.45}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            color="#a855f7"
          />
        </mesh>
      </group>

      {/* Atmospheric Stardust Embers */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={dustPositions.length / 3}
            array={dustPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#93c5fd"
          transparent
          opacity={0.65}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
