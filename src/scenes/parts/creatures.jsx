import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { pointer, subscribePointer } from "../../world/pointer.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import { makeRand, between } from "./rand.js";

/**
 * The ginger cat is the thread that ties the day together: asleep on the
 * desk in the morning, dozing in the study, awake on the balcony at night.
 * Drawn once here so it is unmistakably the same animal in all three.
 */
export function SleepingCat({ x = 0, y = 0, scale = 1, breathing = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* contact shadow */}
      <ellipse cx="50" cy="47" rx="42" ry="5" fill="var(--ink)" opacity="0.14" />

      <g
        className={breathing ? "anim-breathe" : undefined}
        style={{ transformOrigin: "50px 46px" }}
      >
        <g filter="url(#wet-soft)">
          {/* curled body */}
          <path
            d="M12 34 C 12 16, 30 7, 52 7 C 76 7, 90 19, 90 32 C 90 42, 78 47, 52 47 C 28 47, 12 45, 12 34 Z"
            fill="url(#g-ginger)"
          />
          {/* haunch */}
          <path
            d="M58 14 C 76 13, 88 22, 88 32 C 88 41, 78 46, 62 46 C 70 36, 68 22, 58 14 Z"
            fill="#cc8245"
            opacity="0.75"
          />
          {/* tail wrapping to the front */}
          <path
            d="M88 34 C 98 38, 95 49, 80 48 C 68 47, 56 46, 46 45"
            fill="none"
            stroke="url(#g-ginger)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M88 34 C 98 38, 95 49, 80 48"
            fill="none"
            stroke="#f0bd87"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>

        {/* stripes */}
        <g stroke="#bb7338" strokeWidth="2.6" strokeLinecap="round" opacity="0.55" fill="none">
          <path d="M44 11 Q 46 17 43 22" />
          <path d="M55 10 Q 58 17 55 23" />
          <path d="M66 13 Q 70 20 67 26" />
          <path d="M76 19 Q 80 25 78 31" />
        </g>

        {/* head */}
        <g transform="translate(24 30)">
          <g className="anim-ear" style={{ transformOrigin: "0px 0px" }}>
            <path d="M-13 -7 L -8 -19 L -1 -9 Z" fill="#dd9354" />
            <path d="M-11.5 -8.5 L -8.5 -15.5 L -4.5 -9.5 Z" fill="#e8a9a0" />
            <path d="M3 -10 L 11 -19 L 14 -7 Z" fill="#dd9354" />
            <path d="M5 -10 L 10.5 -15.5 L 12 -8.5 Z" fill="#e8a9a0" />
          </g>
          <ellipse cx="0" cy="0" rx="15" ry="13.5" fill="url(#g-ginger)" filter="url(#wet-soft)" />
          <path d="M-14 -2 A 15 13.5 0 0 1 -2 -13" fill="none" stroke="#f3c693" strokeWidth="3" opacity="0.55" strokeLinecap="round" />
          {/* closed eyes */}
          <path d="M-9 0 Q -5.5 3.4 -2 0" fill="none" stroke="#5a3a21" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 0 Q 6.5 3.4 10 0" fill="none" stroke="#5a3a21" strokeWidth="1.5" strokeLinecap="round" />
          {/* muzzle */}
          <path d="M-3 5.5 L 0 8 L 3 5.5" fill="#e8a9a0" />
          <path d="M0 8 L 0 10" stroke="#5a3a21" strokeWidth="1" strokeLinecap="round" />
          <path d="M0 10 Q -3 12 -5.5 10" fill="none" stroke="#5a3a21" strokeWidth="1" strokeLinecap="round" />
          <path d="M0 10 Q 3 12 5.5 10" fill="none" stroke="#5a3a21" strokeWidth="1" strokeLinecap="round" />
          {/* whiskers */}
          <g stroke="#f7e4c6" strokeWidth="0.9" strokeLinecap="round" opacity="0.8">
            <path d="M-6 7 L -19 4.5" />
            <path d="M-6 9 L -18 9.5" />
            <path d="M6 7 L 19 4.5" />
            <path d="M6 9 L 18 9.5" />
          </g>
        </g>

        {/* front paws */}
        <ellipse cx="38" cy="44" rx="8" ry="4.2" fill="#eab079" />
        <ellipse cx="50" cy="45" rx="7.5" ry="4" fill="#e3a46c" />
      </g>
    </g>
  );
}

/**
 * Upright cat. When `watching`, its eyes follow the pointer; only the pupils
 * are touched, so nothing around it is redrawn.
 */
export function SittingCat({ x = 0, y = 0, scale = 1, watching = false, glowEyes = false }) {
  const eyes = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!watching || reduced) return undefined;
    let last = "";
    const track = () => {
      const next = `translate(${((pointer.x - 0.5) * 1.7).toFixed(1)} ${((pointer.y - 0.4) * 1.3).toFixed(1)})`;
      if (next === last) return;
      last = next;
      eyes.current?.setAttribute("transform", next);
    };
    const release = subscribePointer();
    gsap.ticker.add(track);
    return () => {
      gsap.ticker.remove(track);
      release();
    };
  }, [watching, reduced]);

  const iris = glowEyes ? "#f6d99a" : "#6fa08a";

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="2" rx="26" ry="4.5" fill="#000" opacity="0.2" />
      <g className="anim-breathe" style={{ transformOrigin: "0px 0px" }}>
        <g filter="url(#wet-soft)">
          {/* tail curled around the feet */}
          <path
            d="M20 -4 C 36 -2, 40 10, 22 8 C 10 7, -2 6, -12 3"
            fill="none"
            stroke="#c07f45"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* seated body */}
          <path
            d="M-19 0 C -21 -26, -12 -44, 0 -44 C 12 -44, 21 -26, 19 0 Z"
            fill="url(#g-ginger)"
          />
          <path d="M4 -42 C 14 -36, 20 -20, 18 0 L 8 0 C 12 -18, 10 -32, 4 -42 Z" fill="#c8813f" opacity="0.6" />
        </g>
        <g stroke="#b06f33" strokeWidth="2.2" strokeLinecap="round" opacity="0.45" fill="none">
          <path d="M-8 -34 Q -5 -28 -8 -22" />
          <path d="M4 -36 Q 8 -29 5 -23" />
          <path d="M-10 -18 Q -6 -12 -9 -6" />
        </g>

        {/* head */}
        <g transform="translate(0 -50)">
          <path d="M-14 -5 L -10 -18 L -2 -8 Z" fill="#dd9354" />
          <path d="M-12.4 -6.5 L -10 -14 L -5.5 -8.5 Z" fill="#e8a9a0" />
          <path d="M2 -8 L 10 -18 L 14 -5 Z" fill="#dd9354" />
          <path d="M4 -8.5 L 9.5 -14 L 12.4 -6.5 Z" fill="#e8a9a0" />
          <ellipse cx="0" cy="0" rx="15" ry="13" fill="url(#g-ginger)" filter="url(#wet-soft)" />
          <path d="M-13 -3 A 15 13 0 0 1 -1 -12.5" fill="none" stroke="#f3c693" strokeWidth="3" opacity="0.5" strokeLinecap="round" />

          {/* eyes that track */}
          <g>
            <ellipse cx="-5.5" cy="-0.5" rx="3.6" ry="4" fill="#fdf3dd" />
            <ellipse cx="5.5" cy="-0.5" rx="3.6" ry="4" fill="#fdf3dd" />
            <g ref={eyes}>
              <ellipse cx="-5.5" cy="-0.5" rx="2.5" ry="3.1" fill={iris} />
              <ellipse cx="5.5" cy="-0.5" rx="2.5" ry="3.1" fill={iris} />
              <ellipse cx="-5.5" cy="-0.5" rx="1.05" ry="2.5" fill="#241c1a" />
              <ellipse cx="5.5" cy="-0.5" rx="1.05" ry="2.5" fill="#241c1a" />
              <circle cx="-6.6" cy="-2" r="0.8" fill="#fff" opacity="0.9" />
              <circle cx="4.4" cy="-2" r="0.8" fill="#fff" opacity="0.9" />
            </g>
          </g>

          <path d="M-2.6 5 L 0 7.2 L 2.6 5" fill="#e8a9a0" />
          <path d="M0 7.2 L 0 9" stroke="#5a3a21" strokeWidth="1" strokeLinecap="round" />
          <path d="M0 9 Q -2.8 10.8 -5 9" fill="none" stroke="#5a3a21" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M0 9 Q 2.8 10.8 5 9" fill="none" stroke="#5a3a21" strokeWidth="0.9" strokeLinecap="round" />
          <g stroke="#f7e4c6" strokeWidth="0.85" strokeLinecap="round" opacity="0.75">
            <path d="M-6 6 L -18 3.5" />
            <path d="M-6 8 L -17 8.5" />
            <path d="M6 6 L 18 3.5" />
            <path d="M6 8 L 17 8.5" />
          </g>
        </g>

        <ellipse cx="-9" cy="-1" rx="6.5" ry="3.4" fill="#eab079" />
        <ellipse cx="4" cy="-1" rx="6.5" ry="3.4" fill="#eab079" />
      </g>
    </g>
  );
}

/** Distant bird, a pair of strokes. Crosses the sky on a long loop. */
export function Bird({ x = 0, y = 0, scale = 1, color = "var(--ink-soft)", opacity = 0.55, flap = true, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <g
        style={
          flap
            ? { animation: `wing 0.62s ease-in-out ${delay}s infinite`, transformOrigin: "0px 0px" }
            : undefined
        }
      >
        <path d="M-7 0 Q -3.5 -4 0 -0.6 Q 3.5 -4 7 0" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** A flight of birds crossing the whole sky on an unhurried loop. */
export function BirdFlight({ count = 4, top = 18, duration = 48, delay = 0, seed = 61 }) {
  const birds = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: count }, (_, i) => ({
      dx: i * between(r, 16, 30),
      dy: between(r, -14, 14),
      s: between(r, 0.7, 1.15),
      d: between(r, 0, 0.4),
    }));
  }, [count, seed]);

  return (
    <div
      className="bird-flight"
      style={{ top: `${top}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 40" width="160" height="40" focusable="false">
        {birds.map((b, i) => (
          <Bird key={i} x={20 + b.dx} y={20 + b.dy} scale={b.s} delay={b.d} color="#55606b" opacity={0.5} />
        ))}
      </svg>
    </div>
  );
}

/** Fireflies for the night balcony. */
export function Fireflies({ count = 14, seed = 83, color = "#ffe0a0" }) {
  const flies = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: count }, () => ({
      left: between(r, 2, 96),
      top: between(r, 25, 92),
      dur: between(r, 7, 15),
      delay: between(r, 0, 14),
      size: between(r, 2.5, 5),
    }));
  }, [count, seed]);

  return (
    <div className="fireflies" aria-hidden="true">
      {flies.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size,
            height: f.size,
            background: color,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
