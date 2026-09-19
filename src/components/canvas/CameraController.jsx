import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const stationViews = {
  all: {
    camPos: new THREE.Vector3(0, 4.2, 6.2),
    target: new THREE.Vector3(0, 0.2, 0)
  },
  observatory: {
    camPos: new THREE.Vector3(0.89, 2.3, 0.4),
    target: new THREE.Vector3(0.89, 1.16, -1.39)
  },
  habitat: {
    camPos: new THREE.Vector3(0.15, 1.4, 2.6),
    target: new THREE.Vector3(0.15, 0.37, 0.92)
  },
  comms: {
    camPos: new THREE.Vector3(-3.2, 0.9, 0.8),
    target: new THREE.Vector3(-2.19, -0.07, -0.52)
  },
  tent: {
    camPos: new THREE.Vector3(3.0, 0.9, 0.7),
    target: new THREE.Vector3(2.11, 0.01, -0.59)
  },
  beacon: {
    camPos: new THREE.Vector3(0.13, 0.8, 3.8),
    target: new THREE.Vector3(0.13, -0.22, 2.39)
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
