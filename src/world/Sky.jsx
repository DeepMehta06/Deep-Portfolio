import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { PHASES, sampleHour } from "./dayCycle.js";
import { useWorld } from "./WorldProvider.jsx";
import useReducedMotion from "../hooks/useReducedMotion.js";
import { makeRand } from "../scenes/parts/rand.js";

/*
  The single fixed atmosphere every section scrolls over.

  Each hour is painted once as its own full-screen layer. Scrolling only
  crossfades two neighbouring hours and moves the sun, so nothing is repainted
  while the page moves: the compositor does all of it.
*/

const hourBackground = (h) =>
  `linear-gradient(to bottom, transparent 55%, ${h.haze} 100%),
   linear-gradient(to bottom, ${h.skyHigh} 0%, color-mix(in srgb, ${h.skyHigh} 45%, ${h.skyLow}) 52%, ${h.skyLow} 100%)`;

const sunBackground = (h) =>
  `radial-gradient(circle, ${h.sunCore} 0%, ${h.sunHalo} 13%, transparent 66%)`;

function useStars(count = 90) {
  return useMemo(() => {
    const rand = makeRand(20260601);
    return Array.from({ length: count }, () => ({
      x: rand() * 100,
      y: rand() * 72,
      size: 1.2 + rand() * 2.2,
      delay: -rand() * 7,
      dur: 3.5 + rand() * 5,
      bright: 0.45 + rand() * 0.55,
      twinkles: rand() > 0.72,
    }));
  }, [count]);
}

function useClouds() {
  return useMemo(() => {
    const rand = makeRand(77001);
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

export default function Sky() {
  const stars = useStars();
  const clouds = useClouds();
  const reduced = useReducedMotion();
  const { progressRef } = useWorld();
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const hours = [...el.querySelectorAll(".world-sky__hour")];
    const suns = [...el.querySelectorAll(".world-sky__sun i")];
    const sun = el.querySelector(".world-sky__sun");
    const starLayer = el.querySelector(".world-sky__stars");
    const cloudLayer = el.querySelector(".world-sky__clouds");
    let last = -1;

    const show = (node, value) => {
      node.style.opacity = value;
      node.style.visibility = value > 0.001 ? "visible" : "hidden";
    };

    const paint = () => {
      const p = progressRef.current;
      if (Math.abs(p - last) < 0.0002) return;
      last = p;
      const { index, mix, sunX, sunY, star } = sampleHour(p);
      hours.forEach((h, i) => show(h, i === index ? 1 : i === index + 1 ? mix : 0));
      suns.forEach((s, i) => show(s, i === index ? 1 - mix : i === index + 1 ? mix : 0));
      sun.style.transform = `translate3d(${sunX}vw, ${sunY}vh, 0)`;
      show(starLayer, star);
      starLayer.toggleAttribute("data-asleep", star <= 0.001);
      cloudLayer.style.opacity = 1 - star * 0.78;
    };

    paint();
    gsap.ticker.add(paint);
    return () => gsap.ticker.remove(paint);
  }, [progressRef]);

  return (
    <div ref={root} className="world-sky" aria-hidden="true">
      {PHASES.map((h) => (
        <div key={h.id} className="world-sky__hour" style={{ background: hourBackground(h) }} />
      ))}

      <div className="world-sky__sun">
        {PHASES.map((h) => (
          <i key={h.id} style={{ background: sunBackground(h) }} />
        ))}
      </div>

      <div className="world-sky__stars">
        {stars.map((s, i) => (
          <i
            key={i}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              opacity: s.bright,
              animation: s.twinkles && !reduced ? `star-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite` : undefined,
            }}
          />
        ))}
      </div>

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
              animationDuration: `${c.dur}s`,
              animationDelay: `${c.delay}s`,
            }}
          >
            <g fill="#fffaf0">
              {c.puffs.map((p, i) => (
                <ellipse key={i} cx={20 + p.cx} cy={20 + p.cy * 0.4} rx={p.rx} ry={p.ry} />
              ))}
              <rect x="14" y="20" width="132" height="12" rx="6" />
            </g>
          </svg>
        ))}
      </div>
    </div>
  );
}
