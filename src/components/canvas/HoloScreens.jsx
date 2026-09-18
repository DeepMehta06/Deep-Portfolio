import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const holoPanels = [
  {
    id: 'comms',
    label: 'SIGNAL UPLINK // 1420 MHz',
    pos: [-1.45, 0.75, -0.35],
    rot: [0, 0.45, 0],
    scale: [0.65, 0.42, 1],
    type: 'spectrum'
  },
  {
    id: 'beacon',
    label: 'CORE TELEMETRY // STABLE',
    pos: [-0.4, 0.4, 1.25],
    rot: [-0.1, -0.2, 0],
    scale: [0.6, 0.38, 1],
    type: 'bars'
  },
  {
    id: 'tent',
    label: 'BIOSPHERE SENSORS // NOMINAL',
    pos: [1.85, 0.65, 0.65],
    rot: [0, -0.5, 0],
    scale: [0.62, 0.4, 1],
    type: 'wave'
  }
];

function HoloScreenMesh({ panel, onSelectStation, onHoverStation }) {
  const meshRef = useRef();
  const canvasRef = useRef(document.createElement('canvas'));
  const textureRef = useRef();

  // Initialize canvas
  useMemo(() => {
    const c = canvasRef.current;
    c.width = 384;
    c.height = 240;
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    textureRef.current = tex;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    const w = c.width;
    const h = c.height;

    // Clear with semi-transparent cyan sci-fi background
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(6, 18, 38, 0.72)';
    ctx.fillRect(0, 0, w, h);

    // Glowing border
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.75)';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // Corner tech notches
    ctx.fillStyle = '#00f2fe';
    const notch = 12;
    ctx.fillRect(4, 4, notch, 3);
    ctx.fillRect(4, 4, 3, notch);
    ctx.fillRect(w - 4 - notch, 4, notch, 3);
    ctx.fillRect(w - 7, 4, 3, notch);
    ctx.fillRect(4, h - 7, notch, 3);
    ctx.fillRect(4, h - 4 - notch, 3, notch);
    ctx.fillRect(w - 4 - notch, h - 7, notch, 3);
    ctx.fillRect(w - 7, h - 4 - notch, 3, notch);

    // Header label
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00f2fe';
    ctx.fillText(panel.label, 20, 32);

    // Subtle horizontal grid lines
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.15)';
    ctx.lineWidth = 1;
    for (let y = 55; y < h - 25; y += 28) {
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();
    }

    // Dynamic visualization based on panel type
    if (panel.type === 'spectrum') {
      // Audio frequency spectrum bars
      const barCount = 24;
      const barW = (w - 60) / barCount;
      for (let i = 0; i < barCount; i++) {
        const barH = Math.abs(Math.sin(t * 3.5 + i * 0.45)) * 90 + 10;
        const x = 30 + i * barW;
        const y = h - 35 - barH;

        const grad = ctx.createLinearGradient(0, y, 0, h - 35);
        grad.addColorStop(0, '#00f2fe');
        grad.addColorStop(1, 'rgba(0, 242, 254, 0.2)');

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barW - 4, barH);
      }
    } else if (panel.type === 'bars') {
      // Horizontal metric telemetry bars
      const metrics = ['FLUX DENSITY', 'CRYSTAL SYNC', 'OUTPOST POWER'];
      metrics.forEach((m, idx) => {
        const y = 75 + idx * 45;
        ctx.font = '12px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.fillText(m, 24, y);

        const val = 0.5 + Math.sin(t * 2 + idx * 1.5) * 0.35;
        const barWidth = 180;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fillRect(170, y - 11, barWidth, 12);

        ctx.fillStyle = '#00f2fe';
        ctx.fillRect(170, y - 11, barWidth * Math.max(0.1, Math.min(1, val)), 12);
      });
    } else {
      // Oscilloscope waveform
      ctx.strokeStyle = '#00f2fe';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 20; x < w - 20; x += 4) {
        const norm = (x - 20) / (w - 40);
        const wave = Math.sin(norm * 14 + t * 5) * 35 * Math.sin(norm * Math.PI);
        const y = h / 2 + 20 + wave;
        if (x === 20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Telemetry status readout
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillStyle = '#a855f7';
      ctx.fillText('STATUS: SYNCHRONIZED', 24, h - 22);
    }

    if (textureRef.current) {
      textureRef.current.needsUpdate = true;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={panel.pos}
      rotation={panel.rot}
      scale={panel.scale}
      onClick={(e) => {
        e.stopPropagation();
        onSelectStation?.(panel.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHoverStation?.(panel.id);
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default';
        onHoverStation?.(null);
      }}
    >
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={textureRef.current}
        transparent
        opacity={0.88}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

export function HoloScreens({ onSelectStation, onHoverStation }) {
  const groupRef = useRef();

  useFrame((state) => {
    // Synchronize HUD panels with zero-g island levitation
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.65) * 0.07;
      groupRef.current.rotation.z = Math.sin(t * 0.4) * 0.012;
      groupRef.current.rotation.x = Math.cos(t * 0.35) * 0.008;
    }
  });

  return (
    <group ref={groupRef}>
      {holoPanels.map((panel) => (
        <HoloScreenMesh
          key={panel.id}
          panel={panel}
          onSelectStation={onSelectStation}
          onHoverStation={onHoverStation}
        />
      ))}
    </group>
  );
}
