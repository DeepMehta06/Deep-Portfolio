import { useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Leaf } from "../scenes/parts/foliage.jsx";
import { makeRand, between } from "../scenes/parts/rand.js";
import useReducedMotion from "../hooks/useReducedMotion.js";
import { isLite } from "../lib/lite.js";

gsap.registerPlugin(ScrollTrigger);

/*
  The branch the camera brushes past on its way from one place to the next.
  It hides the join between two scenes, and because it is nearer than
  anything in either of them, it crosses the frame fastest.
*/
function Branch({ seed, count, fill, dark, size, focus }) {
  const leaves = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: count }, () => {
      const side = r() < 0.5 ? -1 : 1;
      const out = Math.pow(r(), 0.62);
      const x = 720 + side * out * 800;
      const spread = 26 + out * out * 150;
      return {
        x,
        y: 200 + (r() + r() - 1) * spread,
        rot: between(r, -180, 180),
        s: size * between(r, 0.7, 1.35) * (0.7 + out * 0.55),
        back: r() > 0.5,
        tone: r(),
      };
    }).sort((a, b) => Number(b.back) - Number(a.back));
  }, [seed, count, size]);

  return (
    <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice" focusable="false">
      <g filter={focus}>
      <path
        d="M-60 214 C 120 170, 300 236, 520 206 S 900 188, 1100 212 S 1380 176, 1500 208"
        fill="none"
        stroke={dark}
        strokeWidth={size * 2.2}
        strokeLinecap="round"
      />
      {leaves.map((l, i) => (
        <Leaf key={i} x={l.x} y={l.y} rot={l.rot} scale={l.s} fill={l.back ? dark : `color-mix(in srgb, ${fill} ${Math.round(45 + l.tone * 55)}%, ${dark})`} rib={false} />
      ))}
      </g>
    </svg>
  );
}

export default function Seam({ seed = 1, fill = "#4d6b46", dark = "#34492f" }) {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || isLite) return;
      const vh = () => window.innerHeight / 100;
      [
        [".seam__far", 14, -12, -1.5, 1.5],
        [".seam__near", 27, -26, 2.5, -2],
      ].forEach(([sel, from, to, r0, r1]) =>
        gsap.fromTo(
          sel,
          { y: () => from * vh(), rotate: r0 },
          {
            y: () => to * vh(),
            rotate: r1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "top top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        )
      );
    },
    { scope: root, dependencies: [reduced] }
  );

  return (
    <div ref={root} className="seam" aria-hidden="true">
      <div className="seam__far">
        <Branch seed={seed * 97} count={170} size={1.7} fill={fill} dark={dark} focus="url(#far)" />
      </div>
      <div className="seam__near">
        <Branch seed={seed * 131} count={46} size={3} fill={dark} dark={`color-mix(in srgb, ${dark} 78%, #0d130c)`} focus="url(#far-deep)" />
      </div>
    </div>
  );
}
