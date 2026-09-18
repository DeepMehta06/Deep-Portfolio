import React from 'react';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';

export function PostProcessing() {
  return (
    <EffectComposer multisampling={4}>
      {/* Cinematic Bloom on emissive windows, crystals, beacon, and HUD panels */}
      <Bloom
        luminanceThreshold={0.65}
        luminanceSmoothing={0.75}
        intensity={1.4}
        mipmapBlur
      />
      {/* Subtle outer vignette to frame deep space composition */}
      <Vignette
        eskil={false}
        offset={0.15}
        darkness={0.75}
      />
    </EffectComposer>
  );
}
