/*
  One sun, one sky, one day.

  Seven hours, keyed to scroll progress (0 at the top of Home, 1 at the bottom
  of Contact). The sky crossfades between neighbouring hours as you scroll.
  Each scene is lit by the hour it sits at and keeps that light, so scrolling
  never forces a painted scene to be redrawn.
*/

export const PHASES = [
  {
    at: 0,
    id: "morning",
    skyHigh: "#8fc2de",
    skyLow: "#fbe7c6",
    sunX: 18,
    sunY: 34,
    sunCore: "#fff3d2",
    sunHalo: "rgba(255, 222, 162, 0.55)",
    lightWarm: "#ffd9a0",
    lightCool: "#cfe3ef",
    haze: "rgba(251, 243, 228, 0.30)",
    star: 0,
    ambient: "#fbf3e4",
    onAmbient: "#4a3f35",
    onAmbientSoft: "#6b5d4f",
  },
  {
    at: 0.17,
    id: "late-morning",
    skyHigh: "#9ccbe4",
    skyLow: "#fdf0d8",
    sunX: 30,
    sunY: 22,
    sunCore: "#fff8e4",
    sunHalo: "rgba(255, 233, 186, 0.48)",
    lightWarm: "#ffe6bc",
    lightCool: "#dcebf3",
    haze: "rgba(251, 243, 228, 0.24)",
    star: 0,
    ambient: "#fcf6ea",
    onAmbient: "#4a3f35",
    onAmbientSoft: "#6b5d4f",
  },
  {
    at: 0.34,
    id: "afternoon",
    skyHigh: "#a6d2e7",
    skyLow: "#fff6e2",
    sunX: 50,
    sunY: 14,
    sunCore: "#fffaf0",
    sunHalo: "rgba(255, 240, 205, 0.42)",
    lightWarm: "#fff0cf",
    lightCool: "#e4f0f6",
    haze: "rgba(255, 250, 238, 0.20)",
    star: 0,
    ambient: "#fdf8ee",
    onAmbient: "#453a30",
    onAmbientSoft: "#6b5d4f",
  },
  {
    at: 0.52,
    id: "golden",
    skyHigh: "#b7d4e0",
    skyLow: "#f7cf96",
    sunX: 70,
    sunY: 30,
    sunCore: "#ffe7ae",
    sunHalo: "rgba(248, 190, 118, 0.55)",
    lightWarm: "#ffcf8c",
    lightCool: "#e3dcd0",
    haze: "rgba(247, 214, 164, 0.26)",
    star: 0,
    ambient: "#fbeedb",
    onAmbient: "#4a3f35",
    onAmbientSoft: "#6b5d4f",
  },
  {
    at: 0.69,
    id: "sunset",
    skyHigh: "#8fa6c4",
    skyLow: "#eb9a63",
    sunX: 84,
    sunY: 54,
    sunCore: "#ffc98a",
    sunHalo: "rgba(232, 113, 74, 0.52)",
    lightWarm: "#f6a86a",
    lightCool: "#c3bccb",
    haze: "rgba(232, 150, 104, 0.24)",
    star: 0.06,
    ambient: "#f7e3cd",
    onAmbient: "#4a3f35",
    onAmbientSoft: "#6b5d4f",
  },
  {
    at: 0.85,
    id: "dusk",
    skyHigh: "#4d5577",
    skyLow: "#c08a84",
    sunX: 93,
    sunY: 78,
    sunCore: "#f0a97f",
    sunHalo: "rgba(190, 120, 110, 0.40)",
    lightWarm: "#dc9472",
    lightCool: "#8e93ad",
    haze: "rgba(120, 110, 140, 0.22)",
    star: 0.45,
    ambient: "#5c5570",
    onAmbient: "#fbf3e4",
    onAmbientSoft: "#e3d6c4",
  },
  {
    at: 1,
    id: "night",
    skyHigh: "#131325",
    skyLow: "#39354f",
    sunX: 100,
    sunY: 104,
    sunCore: "#6e6a8f",
    sunHalo: "rgba(80, 76, 118, 0.30)",
    lightWarm: "#b98a6a",
    lightCool: "#5b6286",
    haze: "rgba(28, 27, 42, 0.30)",
    star: 1,
    ambient: "#1c1b2a",
    onAmbient: "#fbf3e4",
    onAmbientSoft: "#c7bcae",
  },
];

export const hourById = Object.fromEntries(PHASES.map((h) => [h.id, h]));

/** The hour each section sits at. */
export const SECTION_HOUR = {
  home: "morning",
  about: "late-morning",
  skills: "afternoon",
  projects: "golden",
  experience: "sunset",
  writing: "dusk",
  contact: "night",
};

/** Light for one scene, as CSS variables scoped to that scene's root. */
export function sceneLight(sectionId) {
  const h = hourById[SECTION_HOUR[sectionId]] ?? PHASES[0];
  return {
    "--light-warm": h.lightWarm,
    "--light-cool": h.lightCool,
    "--ambient": h.ambient,
    "--on-ambient": h.onAmbient,
    "--on-ambient-soft": h.onAmbientSoft,
  };
}

const lerp = (a, b, t) => a + (b - a) * t;

/** Which two hours to blend at a scroll progress, and where the sun is. */
export function sampleHour(p) {
  const t = Math.min(1, Math.max(0, p));
  let index = 0;
  while (index < PHASES.length - 2 && t > PHASES[index + 1].at) index += 1;
  const a = PHASES[index];
  const b = PHASES[index + 1];
  const k = (t - a.at) / (b.at - a.at);
  // Smootherstep: light that changes linearly reads as mechanical.
  const mix = k * k * k * (k * (k * 6 - 15) + 10);
  return {
    index,
    mix,
    sunX: lerp(a.sunX, b.sunX, mix),
    sunY: lerp(a.sunY, b.sunY, mix),
    star: lerp(a.star, b.star, mix),
  };
}
