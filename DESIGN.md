# DEEP OUTPOST // SECTOR-06 — DESIGN.MD
> Visual Identity, 3D Scene Architecture & Interaction Specification  
> **Classification:** Deep Space Research Outpost — Immersive 3D Portfolio Experience  
> **Status:** Phase 1 Foundation Specification · **Art Direction Reference:** `Assets/IMG-20260905-WA0005.jpg`  
> **Interaction Reference:** Lusion Design Framework (`MDs/design.md`)

---

## 1. Executive Vision & Philosophy

This project is **not** a conventional web portfolio with a detached 3D canvas backdrop. **The 3D environment itself IS the primary user experience.**

The user arrives at **Deep Outpost 06**, an isolated sci-fi research enclave perched atop a floating asteroid island in deep celestial space. Every portfolio milestone, project showcase, and technological narrative is embedded as a functional component of this physical space:

- **The Observatory:** Deep research, high-level vision, exploration.
- **The Science Habitat:** Core software engineering, systems architecture, lab projects.
- **The Long-Range Satellite Dish:** Communications, networking, integrations, APIs.
- **The Expedition Field Tent:** Creative endeavors, experimental prototypes, field logs.
- **The Survey Beacon:** Contact transmission, live telemetry, interactive uplink.
- **The Crystal Formations:** Technical foundations, raw computational power, shaders, WebGL mastery.

The visitor experiences the environment through cinematic camera choreography, physicalized lighting, ambient procedural soundscapes, and floating holographic HUD data displays.

---

## 2. Visual Identity & Color Tokens

Our aesthetic is **Dark Game-Cinematic Sci-Fi Realism** with a stark **Warm vs. Cold** lighting contrast, deep silhouettes, and rich negative space.

### Color Palette

| Role | Token | Value | Applied To |
| :--- | :--- | :--- | :--- |
| **Deep Space Void** | `--space-black` | `#03040B` | Deep canvas clear color, infinite cosmic background |
| **Celestial Indigo** | `--space-indigo` | `#070B18` | Distant space gradient, background starfield depth |
| **Nebula Violet** | `--nebula-purple` | `#3b1464` | Sub-island cosmic dust clouds, ambient floor reflection |
| **Nebula Cyan** | `--nebula-blue` | `#11234a` | Distant celestial glow, horizon rim |
| **Terrain Basalt** | `--rock-slate` | `#151821` | Floating island rock faces, crater plateaus, stone steps |
| **Structural Metal** | `--module-hull` | `#242838` | Research habitat walls, observatory base, dish strut |
| **Moonlight Key** | `--light-key-blue`| `#7a9ad6` | Directional cold key light, terrain specular edge |
| **Crystal Glow** | `--crystal-violet`| `#9333ea` | Hexagonal crystal spires, emissive crystal facets |
| **Crystal Core** | `--crystal-neon` | `#c084fc` | High-frequency crystal light spikes, subsurface rim |
| **Warm Window Glow**| `--warm-amber` | `#ff9f1c` | Observatory windows, habitat module portals |
| **Interior Warmth** | `--warm-gold` | `#ffbf47` | Interior room point lights, tent interior illumination |
| **Beacon Core** | `--beacon-flame` | `#ff5400` | Front survey platform lantern, pulsing fire core |
| **Holographic HUD** | `--hud-cyan` | `#00f2fe` | Floating telemetry screens, wireframes, signal wave |
| **Telemetry Amber** | `--hud-amber` | `#f59e0b` | Alert states, sensor readings, coordinates readout |
| **UI Surface** | `--ui-glass` | `rgba(10, 13, 22, 0.72)` | Glassmorphic HUD overlay chrome, backdrop-filter 16px |
| **UI Text Primary** | `--text-primary` | `#f1f5f9` | Primary labels, telemetry headers, station IDs |
| **UI Text Dim** | `--text-dim` | `#64748b` | Coordinate numbers, auxiliary telemetry, metadata |

---

## 3. Scene Hierarchy & Architectural Composition

The 3D environment is structured in a clear spatial hierarchy:

```
Scene Root
├── Environment & Cosmos
│   ├── Skybox / Infinite Void (#03040B)
│   ├── Layered Starfield (3,500 pinpoint stars, depth-layered)
│   ├── Volumetric Nebula Cloud (Sub-island violet & deep blue celestial clouds)
│   └── Cosmic Stardust Particles (Slow drifting zero-g embers)
│
├── Floating Outpost Island (Physics & Island Core)
│   ├── Hero Outpost Model (Meshy AI Textured Base Asset)
│   ├── Procedural Basalt Enhancements (Rock facets, cliff edges)
│   ├── Resonant Crystal Spire Clusters (Emissive violet prismatic spires)
│   ├── Holographic Data Screens (Floating 3D HUD panels with animated graphs)
│   └── Survey Lantern Beacon (Stepped octagonal platform with glowing core)
│
├── Cinematic Lighting Architecture
│   ├── Key Light (Cold Directional Moon/Distant Star, Blue #7a9ad6, cast shadow)
│   ├── Fill Light (Deep Indigo Hemisphere Light #070B18 -> #03040B)
│   ├── Violet Rim Light (Directional back-rim grazing crystal facets #a855f7)
│   ├── Local Practical Point Lights:
│   │   ├── Observatory Dome Interior (Warm Amber #ffaa22, intensity: 4.5)
│   │   ├── Observatory Portal Gateway (Cyan Neon #00f2fe, intensity: 2.0)
│   │   ├── Research Habitat Windows (Warm Amber #ff9f1c, intensity: 4.0)
│   │   ├── Expedition Tent Interior (Warm Glow #ff8800, intensity: 3.8)
│   │   └── Survey Beacon Hearth (Pulsing Amber-Flame #ff6600, intensity: 5.5)
│   └── Island Underglow (Subtle violet floor bounce)
│
├── Atmosphere & FX
│   ├── Height Fog (Exp2 Fog falling off at camera distance)
│   ├── Stardust Floating Embers (Point cloud with gentle turbulence)
│   └── Screen Space Post-Processing (Selective Bloom, Chromatic Aberration, ToneMapping)
│
└── Camera & Interaction Rig
    ├── Smooth Damped Orbit Controller (Constrained pitch & distance)
    ├── Station Focus Choreography (Cinematic transitions to POIs)
    └── Cursor Parallax (Micro-sway following pointer motion)
```

---

## 4. Key Environmental Stations (Points of Interest)

| Station ID | Designation | Visual Features | Portfolio Role (Next Phase) |
| :--- | :--- | :--- | :--- |
| **POI-01** | `OBSERVATORY_DOME` | Elevated hilltop peak, stone stairway, glowing amber windows, cyan portal | About Me / Creative Direction / Vision |
| **POI-02** | `SCIENCE_HABITAT` | Chamfered research bunker, twin glowing front/side windows, entry gantry | Core Engineering & Architecture Projects |
| **POI-03** | `COMMS_ARRAY` | High-gain parabolic satellite dish, antenna feed horn, telemetry beacon | Experience / Live Systems / Integrations |
| **POI-04** | `EXPEDITION_TENT` | Sturdy canvas field habitat, warm lantern slit, external cargo crates | Experiments / Lab Prototypes / Playgrounds |
| **POI-05** | `SURVEY_BEACON` | Octagonal foreground dais, stone stairway, radiant pulsing flame core | Contact Terminal / Direct Transmission |
| **POI-06** | `CRYSTAL_CLUSTERS` | Resonant violet geological crystal spires sprouting from terrain | Tech Stack / WebGL & Shader Capabilities |

---

## 5. Interaction & Motion Choreography

Inspired by **Lusion's** architectural principles:

1. **Persistent 3D Canvas:** The WebGL context is never torn down or re-instantiated. All section movements are smooth camera translations in 3D world coordinates.
2. **Zero-G Island Levitation:**
   - The entire outpost gently breathes on the Y axis: `y = sin(time * 0.8) * 0.08`
   - Subtle roll oscillation: `rotZ = sin(time * 0.5) * 0.015`
3. **Pulsing Practical Lights:**
   - The Survey Beacon lantern pulses with organic respiratory rhythm (`sin(time * 2.2)`).
   - Observatory and habitat windows exhibit micro-flicker (subtle voltage variance simulation).
4. **Interactive Holographic Screens:**
   - Hovering over a station activates its holographic data screen: opacity transitions from `0.4` to `0.95`, displaying real-time audio wave monitors, coordinate telemetry, and station status.
5. **Camera Perspective & Constraints:**
   - Default framing: Isometric 3/4 elevated view (~35° elevation, 45° azimuth), matching `IMG-20260905-WA0005.jpg`.
   - Polar angle locked between `25°` and `75°` to prevent the camera from going below the island or losing the cinematic silhouette.
   - Distance limits clamped between `2.8` and `7.5` units.
   - Damping factor `0.05` for heavy, luxurious cinematic inertia.
6. **Station Focus Transitions:**
   - Selecting a station smoothly interpolates both camera position and look-at target using GSAP/damped springs.

---

## 6. Audio Experience Specification

Sound provides tactile presence and spatial depth without overwhelming the visitor:

- **System Audio Engine:** Lightweight Web Audio API synthesizer (no heavy audio files required, zero latency, guaranteed instant load).
- **Cosmic Bed (Drone):** Dual-oscillator sub-bass drone (55Hz / 110Hz) filtered through low-pass bi-quad filter with gentle LFO frequency sweep, evoking the quiet majesty of space.
- **Crystal Resonator:** High-frequency shimmering harmonic chords triggered on station interaction.
- **UI Telemetry Clicks:** Ultra-crisp, short 20ms sine-burst chirps on button hover and station selection.
- **Audio Control:** Explicit minimal sound toggle in the top HUD (`[SOUND: OFF / ON]`), persisting user preference and respecting browser autoplay policies.

---

## 7. Performance & Optimization Budget

- **Target Framerate:** Solid 60 FPS on standard desktop GPUs; adaptive 30-60 FPS on mobile.
- **Draw Call Budget:** Under 60 draw calls total.
- **Geometry:** 127k vertices base GLB model + instanced stars & dust particles.
- **Textures:** WebGL 2.0 mipmapped PBR textures with sRGB encoding.
- **Post-Processing:** Single pass composer with selective bloom threshold (only bright lights and crystals trigger bloom, avoiding hazy washed-out renders).
- **Progressive Loading:** Immediate starry void background and HUD telemetry boots while the high-res outpost GLB streams in with a sleek technical loading progress indicator (`DEEP_SYSTEMS // INITIALIZING TELEMETRY... [84%]`).

---

## 8. Implementation Roadmap

- **Phase 0 (Complete):** Repository inspection, asset verification, bounding box analysis, design specification.
- **Phase 1 (Current Scope):** 
  - Complete 3D sci-fi outpost environment setup.
  - Deep space cosmos, layered starfield, and sub-island nebula.
  - GLB model integration with material tuning and precision practical lights.
  - Additional crystal spire accents and survey beacon.
  - Interactive 3D holographic HUD screens.
  - Atmospheric stardust particles.
  - Cinematic camera controls with station navigation pills.
  - Web Audio soundscape engine.
  - Technical minimal HUD chrome.
- **Phase 2 (Future Phase):** Portfolio content integration, interactive project dossiers, full scroll choreography, resume transmission uplink.
