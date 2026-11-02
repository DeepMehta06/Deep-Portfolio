/*
  One sun, one sky, one day.

  The whole page scrolls over a single fixed atmosphere. These keyframes are
  sampled by scroll progress (0 at the top of Home, 1 at the bottom of
  Contact) and written to CSS custom properties, so neighbouring sections are
  never lit differently at their shared edge — the continuity between scenes
  comes from here rather than from crossfading seven backgrounds.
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

const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const rgbToHex = ([r, g, b]) =>
  "#" +
  [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

const lerp = (a, b, t) => a + (b - a) * t;

const lerpHex = (a, b, t) => {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex([
    lerp(ca[0], cb[0], t),
    lerp(ca[1], cb[1], t),
    lerp(ca[2], cb[2], t),
  ]);
};

const RGBA = /rgba?\(([^)]+)\)/;

const lerpRgba = (a, b, t) => {
  const pa = a.match(RGBA)[1].split(",").map(Number);
  const pb = b.match(RGBA)[1].split(",").map(Number);
  const out = [0, 1, 2].map((i) => Math.round(lerp(pa[i], pb[i], t)));
  const alpha = lerp(pa[3] ?? 1, pb[3] ?? 1, t);
  return `rgba(${out.join(", ")}, ${alpha.toFixed(3)})`;
};

/** Sample the atmosphere at a scroll progress in [0, 1]. */
export function sampleDay(p) {
  const t = Math.min(1, Math.max(0, p));
  let i = 0;
  while (i < PHASES.length - 2 && t > PHASES[i + 1].at) i += 1;
  const a = PHASES[i];
  const b = PHASES[i + 1];
  const span = b.at - a.at;
  const k = span === 0 ? 0 : (t - a.at) / span;
  // Smootherstep keeps the light from changing linearly, which reads mechanical.
  const e = k * k * k * (k * (k * 6 - 15) + 10);

  return {
    id: e < 0.5 ? a.id : b.id,
    skyHigh: lerpHex(a.skyHigh, b.skyHigh, e),
    skyLow: lerpHex(a.skyLow, b.skyLow, e),
    sunX: lerp(a.sunX, b.sunX, e),
    sunY: lerp(a.sunY, b.sunY, e),
    sunCore: lerpHex(a.sunCore, b.sunCore, e),
    sunHalo: lerpRgba(a.sunHalo, b.sunHalo, e),
    lightWarm: lerpHex(a.lightWarm, b.lightWarm, e),
    lightCool: lerpHex(a.lightCool, b.lightCool, e),
    haze: lerpRgba(a.haze, b.haze, e),
    star: lerp(a.star, b.star, e),
    ambient: lerpHex(a.ambient, b.ambient, e),
    onAmbient: lerpHex(a.onAmbient, b.onAmbient, e),
    onAmbientSoft: lerpHex(a.onAmbientSoft, b.onAmbientSoft, e),
  };
}

/** Write a sampled atmosphere onto the document root as CSS variables. */
export function applyDay(day, root = document.documentElement) {
  const s = root.style;
  s.setProperty("--sky-high", day.skyHigh);
  s.setProperty("--sky-low", day.skyLow);
  s.setProperty("--sun-x", `${day.sunX}%`);
  s.setProperty("--sun-y", `${day.sunY}%`);
  s.setProperty("--sun-core", day.sunCore);
  s.setProperty("--sun-glow", day.sunHalo);
  s.setProperty("--light-warm", day.lightWarm);
  s.setProperty("--light-cool", day.lightCool);
  s.setProperty("--haze", day.haze);
  s.setProperty("--star-opacity", day.star.toFixed(3));
  s.setProperty("--ambient", day.ambient);
  s.setProperty("--on-ambient", day.onAmbient);
  s.setProperty("--on-ambient-soft", day.onAmbientSoft);
}
