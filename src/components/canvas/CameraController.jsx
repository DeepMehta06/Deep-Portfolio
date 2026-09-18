import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const stationViews = {
  all: {
    camPos: new THREE.Vector3(0.2, 4.4, 6.4),
    target: new THREE.Vector3(0, 0.2, 0)
  },
  observatory: {
    camPos: new THREE.Vector3(-0.3, 2.8, 1.9),
    target: new THREE.Vector3(-0.1, 1.6, -0.9)
  },
  habitat: {
    camPos: new THREE.Vector3(1.1, 1.3, 2.2),
    target: new THREE.Vector3(0.55, 0.45, 0.55)
  },
  comms: {
    camPos: new THREE.Vector3(-2.8, 1.5, 1.4),
    target: new THREE.Vector3(-2.1, 0.6, -0.7)
  },
  tent: {
    camPos: new THREE.Vector3(2.8, 1.2, 1.5),
    target: new THREE.Vector3(1.9, 0.35, -0.15)
  },
  beacon: {
    camPos: new THREE.Vector3(-1.0, 0.85, 3.1),
    target: new THREE.Vector3(-0.95, 0.1, 1.65)
  }
};

export function CameraController({ activeStation }) {
  const controlsRef = useRef();
  const { camera } = useThree();

  const currentCamTarget = useRef(new THREE.Vector3().copy(stationViews.all.camPos));
  const currentLookTarget = useRef(new THREE.Vector3().copy(stationViews.all.target));
  const isTransitioning = useRef(false);

  useEffect(() => {
    const view = stationViews[activeStation] || stationViews.all;
    currentCamTarget.current.copy(view.camPos);
    currentLookTarget.current.copy(view.target);
    isTransitioning.current = true;
  }, [activeStation]);

  useFrame((_, delta) => {
    if (controlsRef.current) {
      if (isTransitioning.current) {
        // Smooth lerp transition
        const factor = THREE.MathUtils.clamp(delta * 2.8, 0.01, 0.2);
        camera.position.lerp(currentCamTarget.current, factor);
        controlsRef.current.target.lerp(currentLookTarget.current, factor);
        controlsRef.current.update();

        if (camera.position.distanceTo(currentCamTarget.current) < 0.05) {
          isTransitioning.current = false;
        }
      } else {
        controlsRef.current.update();
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      minDistance={2.5}
      maxDistance={8.5}
      minPolarAngle={Math.PI / 6} // ~30 degrees, prevents looking directly from top
      maxPolarAngle={Math.PI / 2.25} // ~80 degrees, prevents going below island
      maxAzimuthAngle={Math.PI / 2.2}
      minAzimuthAngle={-Math.PI / 2.2}
    />
  );
}
