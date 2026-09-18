import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Cosmos } from './Cosmos';
import { LightingRig } from './LightingRig';
import { OutpostIsland } from './OutpostIsland';
import { Crystals } from './Crystals';
import { HoloScreens } from './HoloScreens';
import { CameraController } from './CameraController';
import { PostProcessing } from './PostProcessing';

export function Experience({ activeStation, onSelectStation, onHoverStation }) {
  return (
    <div className="canvas-container">
      <Canvas
        shadows
        camera={{
          position: [0.2, 4.4, 6.4],
          fov: 42,
          near: 0.1,
          far: 200
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance'
        }}
      >
        <color attach="background" args={['#03040B']} />

        <Suspense fallback={null}>
          <Cosmos />
          <LightingRig />
          <OutpostIsland onSelectStation={onSelectStation} />
          <Crystals />
          <HoloScreens
            onSelectStation={onSelectStation}
            onHoverStation={onHoverStation}
          />
          <CameraController activeStation={activeStation} />
          <PostProcessing />
        </Suspense>
      </Canvas>
    </div>
  );
}
