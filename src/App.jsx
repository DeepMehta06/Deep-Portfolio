import React, { useState } from 'react';
import { Experience } from './components/canvas/Experience';
import { HUDOverlay } from './components/ui/HUDOverlay';

export function App() {
  const [activeStation, setActiveStation] = useState('all');
  const [hoveredStation, setHoveredStation] = useState(null);
  const [isAudioActive, setIsAudioActive] = useState(false);

  return (
    <main style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Experience
        activeStation={activeStation}
        onSelectStation={setActiveStation}
        onHoverStation={setHoveredStation}
      />
      <HUDOverlay
        activeStation={activeStation}
        hoveredStation={hoveredStation}
        onSelectStation={setActiveStation}
        isAudioActive={isAudioActive}
        setIsAudioActive={setIsAudioActive}
      />
    </main>
  );
}

export default App;
