import React from 'react';
import { Volume2, VolumeX, Compass, Radio, Database, Shield, Zap, Sparkles } from 'lucide-react';
import { soundEngine } from '../../audio/SoundEngine';

const stationsMeta = {
  all: {
    id: 'OVERVIEW',
    title: 'DEEP OUTPOST // SECTOR-06',
    desc: 'Autonomous deep-space research platform operating in the outer rim. Fully synchronized with local crystal geological resonance.',
    role: 'Primary Orbit Perspective',
    stats: [
      { label: 'COORDINATES', val: 'RA 14h 29m // DEC -62°40\'' },
      { label: 'SYSTEM STATE', val: 'NOMINAL // 100%' },
      { label: 'ATMOSPHERE', val: 'VACUUM SHIELD ACTIVE' }
    ]
  },
  observatory: {
    id: 'POI-01',
    title: 'STELLAR OBSERVATORY',
    desc: 'High-elevation dome monitoring distant cosmic arrays and celestial trajectories. Houses high-gain optical and quantum sensor arrays.',
    role: 'Creative Direction & Architectural Vision',
    stats: [
      { label: 'APERTURE', val: '4.8M LIQUID MIRROR' },
      { label: 'CORE TEMP', val: '21.4°C' },
      { label: 'SPECTRAL FEED', val: 'ULTRAVIOLET / IR' }
    ]
  },
  habitat: {
    id: 'POI-02',
    title: 'SCIENCE HABITAT MODULE',
    desc: 'Reinforced pressurized laboratory bunker for high-throughput computational workflows and shader engine compilation.',
    role: 'Core Software Engineering & Systems',
    stats: [
      { label: 'POWER DRAW', val: '42.8 kW' },
      { label: 'CONTAINMENT', val: 'LEVEL 5 BIO-SEALED' },
      { label: 'BUS CLOCK', val: '4.2 THz' }
    ]
  },
  comms: {
    id: 'POI-03',
    title: 'LONG-RANGE COMMS ARRAY',
    desc: 'Parabolic deep-space transmitter routing real-time telemetry, API uplinks, and decentralized node communications.',
    role: 'Networking, Integrations & Real-Time APIs',
    stats: [
      { label: 'CARRIER FREQ', val: '1420.405 MHz' },
      { label: 'UPLINK SPEED', val: '100 Gbps' },
      { label: 'AZIMUTH ANGLE', val: '312.4° ELEV 48°' }
    ]
  },
  tent: {
    id: 'POI-04',
    title: 'EXPEDITION FIELD TENT',
    desc: 'Deployable forward staging habitat equipped with field diagnostic sensors, survival rations, and experimental hardware rigs.',
    role: 'Experimental Prototypes & Field Logs',
    stats: [
      { label: 'INTERNAL TEMP', val: '18.2°C' },
      { label: 'CARGO CRATES', val: '6 SECURED' },
      { label: 'O2 CONCENTRATION', val: '20.9% NORMAL' }
    ]
  },
  beacon: {
    id: 'POI-05',
    title: 'SURVEY PLATFORM BEACON',
    desc: 'Octagonal stone hearth projecting a thermal guiding flare into the void. Acts as primary navigational focal point and contact terminal.',
    role: 'Contact Terminal & Direct Uplink',
    stats: [
      { label: 'PULSE RATE', val: '2.4 Hz' },
      { label: 'LUMINOSITY', val: '4,800 LUMENS' },
      { label: 'CORE FLUX', val: 'STABLE' }
    ]
  }
};

const dockStations = [
  { id: 'all', label: 'ORBIT VIEW', icon: Compass },
  { id: 'observatory', label: 'OBSERVATORY', icon: Sparkles },
  { id: 'habitat', label: 'SCIENCE HABITAT', icon: Database },
  { id: 'comms', label: 'COMMS DISH', icon: Radio },
  { id: 'tent', label: 'FIELD TENT', icon: Shield },
  { id: 'beacon', label: 'SURVEY BEACON', icon: Zap }
];

export function HUDOverlay({
  activeStation,
  hoveredStation,
  onSelectStation,
  isAudioActive,
  setIsAudioActive
}) {
  const currentStationData =
    stationsMeta[hoveredStation || activeStation] || stationsMeta.all;

  const handleAudioToggle = () => {
    const active = soundEngine.toggle();
    setIsAudioActive(active);
  };

  const handleStationClick = (id) => {
    soundEngine.playClick();
    onSelectStation(id);
  };

  return (
    <div className="hud-layer">
      {/* Corner crosshairs */}
      <div className="hud-crosshair" style={{ top: 24, left: 24 }} />
      <div className="hud-crosshair" style={{ top: 24, right: 24 }} />
      <div className="hud-crosshair" style={{ bottom: 24, left: 24 }} />
      <div className="hud-crosshair" style={{ bottom: 24, right: 24 }} />

      {/* Top Header */}
      <header className="hud-header hud-interactive">
        <div className="hud-brand">
          <div className="hud-indicator-dot" />
          <div>
            <div className="hud-title">DEEP OUTPOST // SECTOR-06</div>
            <div className="hud-subtitle">IMMERSIVE 3D PORTFOLIO ENVIRONMENT</div>
          </div>
        </div>

        <div className="hud-stats-group">
          <div className="hud-stat-pill glass-panel">
            <span style={{ color: 'var(--text-dim)' }}>LOC</span>
            <span style={{ color: 'var(--hud-cyan)' }}>GEO-ORBIT // DEEP SPACE</span>
          </div>
          <div className="hud-stat-pill glass-panel">
            <span style={{ color: 'var(--text-dim)' }}>CRYSTAL SYNC</span>
            <span style={{ color: 'var(--crystal-neon)' }}>ACTIVE 99.4%</span>
          </div>

          {/* Sound Toggle */}
          <button
            className={`hud-audio-btn ${isAudioActive ? 'active' : ''}`}
            onClick={handleAudioToggle}
            title="Toggle Ambient Audio"
          >
            {isAudioActive ? (
              <>
                <Volume2 size={14} />
                <span>AUDIO: ACTIVE</span>
              </>
            ) : (
              <>
                <VolumeX size={14} />
                <span>AUDIO: MUTED</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Active Station Dossier Card */}
      {activeStation !== 'all' && (
        <div className="station-card glass-panel hud-interactive">
          <div className="station-card-tag">
            {currentStationData.id} // {currentStationData.role}
          </div>
          <h2 className="station-card-title">{currentStationData.title}</h2>
          <p className="station-card-desc">{currentStationData.desc}</p>

          <div className="station-card-meta">
            {currentStationData.stats.map((s, idx) => (
              <div key={idx} className="station-meta-row">
                <span className="station-meta-label">{s.label}</span>
                <span className="station-meta-val">{s.val}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => handleStationClick('all')}
            style={{
              marginTop: '14px',
              width: '100%',
              padding: '8px',
              borderRadius: '6px',
              background: 'rgba(0, 242, 254, 0.1)',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              color: 'var(--hud-cyan)',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.08em',
              cursor: 'pointer'
            }}
          >
            ← RETURN TO ORBIT VIEW
          </button>
        </div>
      )}

      {/* Bottom Station Navigation Dock */}
      <nav className="hud-dock glass-panel hud-interactive">
        {dockStations.map((st) => {
          const Icon = st.icon;
          const isActive = activeStation === st.id;
          return (
            <button
              key={st.id}
              className={`dock-pill ${isActive ? 'active' : ''}`}
              onClick={() => handleStationClick(st.id)}
            >
              <Icon size={12} />
              <span>{st.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Interaction Hint */}
      <div className="scroll-hint">
        <div className="scroll-hint-dot" />
        <span>DRAG TO ORBIT · SCROLL TO ZOOM</span>
      </div>
    </div>
  );
}
