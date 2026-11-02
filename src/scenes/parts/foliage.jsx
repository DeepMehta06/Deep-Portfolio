import { useMemo } from "react";
import { makeRand, between } from "./rand.js";

const LEAF = "M0 0 C 5 -7.4 16 -8.6 24 0 C 16 8.6 5 7.4 0 0 Z";
const LEAF_RIB = "M1.5 0 Q 12 -1.6 22.5 0";

export function Leaf({ x = 0, y = 0, rot = 0, scale = 1, fill = "url(#g-leaf)", rib = true, opacity = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`} opacity={opacity}>
      <path d={LEAF} fill={fill} />
      {rib && <path d={LEAF_RIB} fill="none" stroke="#40583d" strokeOpacity="0.28" strokeWidth="0.9" />}
    </g>
  );
}

/** Point on a cubic bezier, used to hang leaves along a stem. */
function cubicAt(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  const dx =
    3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy =
    3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

/**
 * A trailing vine. `p1`/`p2` are the bezier handles, so the same component
 * draws a stem creeping across a window head, down a shelf, or over a
 * balcony rail.
 */
export function Vine({
  from = [0, 0],
  p1 = [40, -20],
  p2 = [90, 40],
  to = [130, 30],
  leaves = 11,
  scale = 1,
  seed = 1,
  fill = "url(#g-leaf)",
  stroke = "#5c7a55",
  swayClass = "anim-sway-soft",
  origin = "0 0",
}) {
  const items = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: leaves }, (_, i) => {
      const t = (i + 0.7) / (leaves + 0.4);
      const pt = cubicAt(from, p1, p2, to, t);
      const side = i % 2 === 0 ? 1 : -1;
      return {
        ...pt,
        rot: pt.angle + side * between(r, 42, 86),
        s: scale * between(r, 0.62, 1.08),
        o: between(r, 0.86, 1),
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed, leaves, scale]);

  const d = `M${from[0]} ${from[1]} C ${p1[0]} ${p1[1]}, ${p2[0]} ${p2[1]}, ${to[0]} ${to[1]}`;

  return (
    <g className={swayClass} style={{ transformOrigin: origin }}>
      <path d={d} fill="none" stroke={stroke} strokeWidth={1.7 * scale} strokeLinecap="round" opacity="0.85" />
      {items.map((l, i) => (
        <Leaf key={i} x={l.x} y={l.y} rot={l.rot} scale={l.s} fill={fill} opacity={l.o} />
      ))}
      <ellipse cx={to[0]} cy={to[1]} rx={2 * scale} ry={2 * scale} fill={stroke} opacity="0.5" />
    </g>
  );
}

/** A dense corner mass of leaves, for framing a composition. */
export function LeafMass({
  x = 0,
  y = 0,
  w = 240,
  h = 180,
  count = 34,
  seed = 5,
  scale = 1,
  fill = "url(#g-leaf)",
  dark = "url(#g-leaf-dark)",
  opacity = 1,
  className = "anim-sway",
  origin = "50% 0%",
}) {
  const leaves = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: count }, () => {
      const px = between(r, 0, w);
      const py = between(r, 0, h);
      // Leaves thin out away from the anchor corner.
      const fade = 1 - (px / w) * 0.35 - (py / h) * 0.3;
      return {
        x: px,
        y: py,
        rot: between(r, -180, 180),
        s: scale * between(r, 0.55, 1.35) * (0.7 + fade * 0.5),
        back: r() > 0.58,
        o: Math.max(0.35, fade) * between(r, 0.85, 1),
      };
    });
  }, [w, h, count, seed, scale]);

  // Placement lives on the outer group and animation on the inner one: a
  // CSS transform animation replaces an SVG transform attribute outright,
  // so putting both on one element throws it back to its own origin.
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <g className={className} style={{ transformOrigin: origin }}>
      <g filter="url(#wet-soft)">
        {leaves
          .filter((l) => l.back)
          .map((l, i) => (
            <Leaf key={`b${i}`} x={l.x} y={l.y} rot={l.rot} scale={l.s} fill={dark} rib={false} opacity={l.o * 0.9} />
          ))}
        {leaves
          .filter((l) => !l.back)
          .map((l, i) => (
            <Leaf key={`f${i}`} x={l.x} y={l.y} rot={l.rot} scale={l.s} fill={fill} opacity={l.o} />
          ))}
      </g>
      </g>
    </g>
  );
}

/** Rounded shrub built from overlapping washes. */
export function Bush({ x = 0, y = 0, w = 90, h = 48, seed = 9, fill = "var(--leaf)", shade = "var(--leaf-deep)", light = "var(--leaf-light)" }) {
  const puffs = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: 6 }, () => ({
      cx: between(r, w * 0.15, w * 0.85),
      cy: between(r, h * 0.35, h * 0.8),
      rx: between(r, w * 0.2, w * 0.36),
      ry: between(r, h * 0.38, h * 0.62),
    }));
  }, [w, h, seed]);

  return (
    <g transform={`translate(${x} ${y})`} filter="url(#wet-soft)">
      <ellipse cx={w / 2} cy={h * 0.78} rx={w * 0.5} ry={h * 0.42} fill={shade} />
      {puffs.map((p, i) => (
        <ellipse key={i} {...p} fill={i % 2 ? fill : shade} />
      ))}
      <ellipse cx={w * 0.38} cy={h * 0.42} rx={w * 0.22} ry={h * 0.3} fill={light} opacity="0.65" />
    </g>
  );
}

/** Cypress-ish upright tree for village silhouettes. */
export function Cypress({ x = 0, y = 0, h = 70, w = 20, fill = "var(--leaf-deep)", light = "var(--leaf)" }) {
  return (
    <g transform={`translate(${x} ${y})`} filter="url(#wet-soft)">
      <path
        d={`M${w / 2} ${-h} C ${w * 0.95} ${-h * 0.55}, ${w} ${-h * 0.12}, ${w / 2} 0 C 0 ${-h * 0.12}, ${w * 0.05} ${-h * 0.55}, ${w / 2} ${-h} Z`}
        fill={fill}
      />
      <path
        d={`M${w / 2} ${-h * 0.92} C ${w * 0.78} ${-h * 0.5}, ${w * 0.8} ${-h * 0.15}, ${w * 0.52} ${-h * 0.05}`}
        fill="none"
        stroke={light}
        strokeWidth="3"
        opacity="0.5"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Broad-canopy tree. */
export function Tree({ x = 0, y = 0, scale = 1, seed = 13, canopy = "var(--leaf)", shade = "var(--leaf-deep)", light = "var(--leaf-light)" }) {
  const puffs = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: 8 }, () => ({
      cx: between(r, -34, 34),
      cy: between(r, -70, -34),
      rx: between(r, 18, 32),
      ry: between(r, 15, 25),
      shade: r() > 0.5,
    }));
  }, [seed]);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-4 0 C -3 -18, -6 -30, -3 -44 L 4 -44 C 6 -30, 4 -18, 5 0 Z"
        fill="var(--timber-deep)"
      />
      <path d="M-2 -32 L -14 -46" stroke="var(--timber-deep)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M2 -38 L 13 -50" stroke="var(--timber-deep)" strokeWidth="2.4" strokeLinecap="round" />
      <g filter="url(#wet-soft)">
        {puffs.map((p, i) => (
          <ellipse key={i} cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={p.shade ? shade : canopy} />
        ))}
        <ellipse cx={-14} cy={-62} rx={20} ry={13} fill={light} opacity="0.55" />
      </g>
    </g>
  );
}

/** Terracotta pot with an upright plant. */
export function PottedPlant({ x = 0, y = 0, scale = 1, seed = 17, leaves = 9, potFill = "url(#g-terracotta)" }) {
  const blades = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: leaves }, (_, i) => ({
      rot: -150 + (i / Math.max(1, leaves - 1)) * 120 + between(r, -9, 9),
      s: between(r, 0.75, 1.25),
      dark: r() > 0.55,
    }));
  }, [seed, leaves]);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform="translate(0 -17)">
        <g className="anim-sway-soft" style={{ transformOrigin: "0px 17px" }}>
        {blades.map((b, i) => (
          <Leaf key={i} rot={b.rot} scale={b.s * 0.95} fill={b.dark ? "url(#g-leaf-dark)" : "url(#g-leaf)"} />
        ))}
        </g>
      </g>
      <path d="M-15 -18 L 15 -18 L 11 6 L -11 6 Z" fill={potFill} filter="url(#wet-soft)" />
      <rect x="-17" y="-21" width="34" height="6" rx="2" fill="#d08f68" />
      <path d="M-15 -18 L -9 -18 L -6 6 L -11 6 Z" fill="#fff" opacity="0.14" />
    </g>
  );
}

/** Pot on a shelf or hook with vines trailing down. */
export function HangingPlant({ x = 0, y = 0, scale = 1, seed = 23, trail = 70 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M-12 -14 L -12 -2 L 12 -2 L 12 -14 Z`} fill="url(#g-terracotta)" filter="url(#wet-soft)" />
      <rect x="-14" y="-17" width="28" height="5" rx="2" fill="#d08f68" />
      <Vine
        from={[-7, -2]}
        p1={[-22, trail * 0.35]}
        p2={[-2, trail * 0.6]}
        to={[-14, trail]}
        leaves={7}
        scale={0.5}
        seed={seed}
        origin="-7px -2px"
      />
      <Vine
        from={[6, -2]}
        p1={[20, trail * 0.3]}
        p2={[2, trail * 0.7]}
        to={[14, trail * 0.86]}
        leaves={6}
        scale={0.46}
        seed={seed + 5}
        origin="6px -2px"
      />
    </g>
  );
}

/** Small five-petal blossom, scattered through the greenery. */
export function Blossom({ x = 0, y = 0, scale = 1, fill = "#fdf4e3", heart = "var(--peach)" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-3.3" rx="2.1" ry="3.2" fill={fill} transform={`rotate(${a})`} />
      ))}
      <circle r="1.4" fill={heart} />
    </g>
  );
}

/** Grass tufts along a path or field edge. */
export function Grass({ x = 0, y = 0, w = 100, count = 18, seed = 31, h = 10, fill = "var(--leaf-deep)" }) {
  const blades = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: count }, () => ({
      x: between(r, 0, w),
      h: between(r, h * 0.5, h),
      lean: between(r, -4, 4),
    }));
  }, [w, count, seed, h]);

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="anim-sway-soft" style={{ transformOrigin: `${w / 2}px 0px` }}>
      {blades.map((b, i) => (
        <path
          key={i}
          d={`M${b.x} 0 Q ${b.x + b.lean} ${-b.h * 0.6} ${b.x + b.lean * 2.2} ${-b.h}`}
          fill="none"
          stroke={fill}
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.75"
        />
      ))}
      </g>
    </g>
  );
}
