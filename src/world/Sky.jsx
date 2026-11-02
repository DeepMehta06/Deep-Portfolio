import { useMemo } from "react";
import useReducedMotion from "../hooks/useReducedMotion.js";

/* Deterministic scatter so the sky is identical on every load. */
function mulberry(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useStars(count = 90) {
  return useMemo(() => {
    const rand = mulberry(20260601);
    return Array.from({ length: count }, () => ({
      x: rand() * 100,
      y: rand() * 72,
      r: 0.5 + rand() * 1.25,
      delay: rand() * 7,
      dur: 3.5 + rand() * 5,
      bright: 0.45 + rand() * 0.55,
    }));
  }, [count]);
}

function useClouds() {
  return useMemo(() => {
    const rand = mulberry(77001);
    return Array.from({ length: 7 }, (_, i) => ({
      id: i,
      y: 6 + rand() * 34,
      scale: 0.55 + rand() * 0.9,
      dur: 150 + rand() * 180,
      delay: -rand() * 260,
      opacity: 0.4 + rand() * 0.45,
      puffs: Array.from({ length: 4 + Math.floor(rand() * 3) }, () => ({
        cx: rand() * 120,
        cy: rand() * 16,
        rx: 22 + rand() * 34,
        ry: 14 + rand() * 14,
      })),
    }));
  }, []);
}

/**
 * The single fixed atmosphere every section scrolls over. Its colours come
 * from the CSS variables that the day cycle rewrites each frame, so this
 * component never re-renders while you scroll.
 */
export default function Sky() {
  const stars = useStars();
  const clouds = useClouds();
  const reduced = useReducedMotion();

  return (
    <div className="world-sky" aria-hidden="true">
      <div className="world-sky__gradient" />
      <div className="world-sky__sun" />

      <svg
        className="world-sky__stars"
        viewBox="0 0 100 72"
        preserveAspectRatio="none"
        focusable="false"
      >
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r * 0.12}
            fill="#fdf6e6"
            opacity={s.bright}
            style={
              reduced
                ? undefined
                : {
                    animation: `star-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
                  }
            }
          />
        ))}
      </svg>

      <div className="world-sky__clouds">
        {clouds.map((c) => (
          <svg
            key={c.id}
            className="world-cloud"
            viewBox="0 0 160 36"
            width="340"
            height="76"
            focusable="false"
            style={{
              top: `${c.y}%`,
              opacity: c.opacity,
              "--s": c.scale,
              animationDuration: reduced ? undefined : `${c.dur}s`,
              animationDelay: reduced ? undefined : `${c.delay}s`,
              animationPlayState: reduced ? "paused" : "running",
            }}
          >
            <g fill="var(--cloud-fill, rgba(255,255,255,0.78))">
              {c.puffs.map((p, i) => (
                <ellipse key={i} cx={20 + p.cx} cy={20 + p.cy * 0.4} rx={p.rx} ry={p.ry} />
              ))}
              <rect x="14" y="20" width="132" height="12" rx="6" />
            </g>
          </svg>
        ))}
      </div>

      <div className="world-sky__haze" />
    </div>
  );
}
