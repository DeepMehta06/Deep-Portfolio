import { useMemo } from "react";
import { makeRand, between, pick } from "./rand.js";

const BOOK_COLOURS = [
  "#8a6a52", "#6f8a7b", "#9a5f4a", "#5f7389", "#a8824f",
  "#7b5f7a", "#4f7a6a", "#b07a5c", "#64708a", "#8f7a4e",
];

/**
 * An interior wall with openings punched through it. The openings are real
 * holes — nothing is painted inside them — so the single fixed sky behind
 * the whole page shows through every window in the world.
 */
export function Wall({ w, h, holes = [], fill = "url(#g-plaster)", x = 0, y = 0 }) {
  const d = useMemo(() => {
    let path = `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
    holes.forEach((o) => {
      path += ` M${o.x} ${o.y} H${o.x + o.w} V${o.y + o.h} H${o.x} Z`;
    });
    return path;
  }, [x, y, w, h, holes]);

  return <path d={d} fillRule="evenodd" fill={fill} />;
}

/** Window frame drawn around an opening. Panes are deliberately empty. */
export function WindowFrame({
  x = 0,
  y = 0,
  w = 200,
  h = 150,
  cols = 2,
  rows = 2,
  frame = 9,
  fill = "url(#g-timber)",
  sill = true,
}) {
  const bars = [];
  for (let c = 1; c < cols; c += 1) {
    bars.push(<rect key={`c${c}`} x={x + (w / cols) * c - 2.5} y={y} width="5" height={h} fill={fill} />);
  }
  for (let r = 1; r < rows; r += 1) {
    bars.push(<rect key={`r${r}`} x={x} y={y + (h / rows) * r - 2.5} width={w} height="5" fill={fill} />);
  }

  return (
    <g>
      <rect x={x - frame} y={y - frame} width={w + frame * 2} height={frame} fill={fill} />
      <rect x={x - frame} y={y + h} width={w + frame * 2} height={frame} fill={fill} />
      <rect x={x - frame} y={y} width={frame} height={h} fill={fill} />
      <rect x={x + w} y={y} width={frame} height={h} fill={fill} />
      {bars}
      {sill && (
        <>
          <rect x={x - frame - 7} y={y + h + frame} width={w + frame * 2 + 14} height={8} rx="2" fill="url(#g-timber-dark)" />
          <rect x={x - frame - 7} y={y + h + frame} width={w + frame * 2 + 14} height={3} fill="#d8a16c" opacity="0.6" />
        </>
      )}
      {/* light catching the inner edge of the frame */}
      <rect x={x - 2} y={y} width="2" height={h} fill="#e9bb84" opacity="0.5" />
      <rect x={x} y={y - 2} width={w} height="2" fill="#e9bb84" opacity="0.4" />
    </g>
  );
}

/** Linen curtain that breathes in the draught. */
export function Curtain({ x = 0, y = 0, w = 54, h = 220, flip = false, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) ${flip ? `scale(-1 1)` : ""}`}>
      <g
        style={{
          animation: `curtain-breathe 9s ease-in-out ${delay}s infinite`,
          transformOrigin: "0px 0px",
        }}
      >
      <path
        d={`M0 0 L${w} 0 C ${w * 0.8} ${h * 0.4}, ${w * 1.15} ${h * 0.7}, ${w * 0.78} ${h} L0 ${h} Z`}
        fill="#f6ecd9"
        opacity="0.9"
        filter="url(#wet-soft)"
      />
      {[0.18, 0.4, 0.62, 0.84].map((f, i) => (
        <path
          key={i}
          d={`M${w * f} 0 C ${w * f - 5} ${h * 0.4}, ${w * f + 6} ${h * 0.7}, ${w * f - 2} ${h}`}
          fill="none"
          stroke="#dfc9a4"
          strokeWidth="2"
          opacity="0.55"
        />
      ))}
      </g>
    </g>
  );
}

export function Book({ x = 0, y = 0, w = 54, h = 10, rot = 0, color = "#8a6a52", band = true }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect width={w} height={h} rx="1.5" fill={color} />
      <rect width={w} height={h * 0.3} rx="1.5" fill="#fff" opacity="0.13" />
      <rect x={w - 4} y="1" width="3" height={h - 2} rx="1" fill="#f3e6cd" opacity="0.85" />
      {band && <rect x={w * 0.18} y="0" width="3" height={h} fill="#000" opacity="0.14" />}
    </g>
  );
}

export function BookStack({ x = 0, y = 0, count = 4, seed = 11, maxW = 62 }) {
  const books = useMemo(() => {
    const r = makeRand(seed);
    let top = 0;
    return Array.from({ length: count }, () => {
      const h = between(r, 8, 13);
      top -= h + 1;
      return {
        w: between(r, maxW * 0.74, maxW),
        h,
        y: top,
        dx: between(r, -5, 5),
        rot: between(r, -1.8, 1.8),
        color: pick(r, BOOK_COLOURS),
      };
    });
  }, [count, seed, maxW]);

  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={maxW / 2} cy="1" rx={maxW * 0.56} ry="3" fill="var(--ink)" opacity="0.14" />
      {books.map((b, i) => (
        <Book key={i} x={b.dx} y={b.y} w={b.w} h={b.h} rot={b.rot} color={b.color} />
      ))}
    </g>
  );
}

/** Upright books filling a shelf run. */
export function BookRow({ x = 0, y = 0, w = 180, seed = 29, h = 46, lean = true }) {
  const books = useMemo(() => {
    const r = makeRand(seed);
    const out = [];
    let cx = 0;
    while (cx < w - 10) {
      const bw = between(r, 7, 14);
      if (cx + bw > w) break;
      out.push({
        x: cx,
        w: bw,
        h: between(r, h * 0.68, h),
        color: pick(r, BOOK_COLOURS),
        rot: lean && r() > 0.86 ? between(r, 4, 9) : 0,
      });
      cx += bw + between(r, 0.5, 2);
    }
    return out;
  }, [w, seed, h, lean]);

  return (
    <g transform={`translate(${x} ${y})`}>
      {books.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${-b.h}) rotate(${b.rot} 0 ${b.h})`}>
          <rect width={b.w} height={b.h} rx="1" fill={b.color} />
          <rect width={b.w} height={b.h} rx="1" fill="url(#g-paper)" opacity="0.08" />
          <rect x="1" y={b.h * 0.18} width={b.w - 2} height="2" fill="#f3e6cd" opacity="0.5" />
          <rect x="1" y={b.h * 0.3} width={b.w - 2} height="1.4" fill="#f3e6cd" opacity="0.32" />
        </g>
      ))}
    </g>
  );
}

export function Shelf({ x = 0, y = 0, w = 200, thickness = 7, brackets = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={thickness} rx="1.5" fill="url(#g-timber)" />
      <rect width={w} height="2" fill="#dba76f" opacity="0.6" />
      <rect y={thickness} width={w} height="4" fill="#000" opacity="0.1" />
      {brackets && (
        <>
          <path d={`M12 ${thickness} l0 12 l10 -12 Z`} fill="var(--timber-deep)" opacity="0.8" />
          <path d={`M${w - 12} ${thickness} l0 12 l-10 -12 Z`} fill="var(--timber-deep)" opacity="0.8" />
        </>
      )}
    </g>
  );
}

export function Mug({ x = 0, y = 0, scale = 1, steam = true, body = "var(--sky-deep)" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {steam && (
        <g opacity="0.75">
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${-3 + i * 3} -4 C ${-7 + i * 3} -12, ${1 + i * 3} -16, ${-3 + i * 3} -26`}
              fill="none"
              stroke="#fff6e4"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{
                animation: `steam-rise ${4 + i * 0.9}s ease-out ${i * 1.4}s infinite`,
                transformOrigin: "center bottom",
              }}
            />
          ))}
        </g>
      )}
      <ellipse cx="0" cy="17" rx="13" ry="3" fill="var(--ink)" opacity="0.15" />
      <path d="M-11 -4 L 11 -4 L 9 15 L -9 15 Z" fill={body} filter="url(#wet-soft)" />
      <ellipse cx="0" cy="-4" rx="11" ry="3.4" fill="#cfe4ed" />
      <ellipse cx="0" cy="-3.6" rx="8.6" ry="2.4" fill="#6f4a2e" opacity="0.75" />
      <path d="M11 0 C 19 0, 19 10, 10 10" fill="none" stroke={body} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M-9 -2 L -7 13" stroke="#fff" strokeWidth="2" opacity="0.22" strokeLinecap="round" />
    </g>
  );
}

/**
 * Laptop with an open lid. `code` paints abstract syntax-coloured rules —
 * never readable text, so nothing in the artwork pretends to be content.
 */
export function Laptop({ x = 0, y = 0, scale = 1, seed = 37, glow = true, id = "lid" }) {
  const clip = `${id}-clip`;
  const lines = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: 11 }, (_, i) => ({
      y: 7 + i * 5.2,
      indent: pick(r, [0, 0, 5, 5, 10]),
      w: between(r, 16, 54),
      c: pick(r, ["#8fd0c4", "#f2b880", "#c3a7e0", "#9fc3e8", "#e8a09a", "#cfd8c5"]),
    }));
  }, [seed]);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {glow && <ellipse cx="0" cy="-30" rx="58" ry="40" fill="#bcd9ea" opacity="0.18" filter="url(#far-deep)" />}
      {/* lid */}
      <path d="M-46 -66 L 46 -66 L 50 -2 L -50 -2 Z" fill="#4a4f58" />
      <path d="M-42 -62 L 42 -62 L 45.5 -6 L -45.5 -6 Z" fill="#23303c" />
      <clipPath id={clip}>
        <path d="M-42 -62 L 42 -62 L 45.5 -6 L -45.5 -6 Z" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {lines.map((l, i) => (
          <rect key={i} x={-38 + l.indent} y={-60 + l.y} width={l.w} height="2.4" rx="1.2" fill={l.c} opacity="0.85" />
        ))}
      </g>
      {/* screen sheen */}
      <path d="M-42 -62 L -8 -62 L -30 -6 L -45.5 -6 Z" fill="#fff" opacity="0.07" />
      {/* base */}
      <path d="M-56 -2 L 56 -2 L 62 8 L -62 8 Z" fill="#c3c8ce" />
      <path d="M-56 -2 L 56 -2 L 58 1.5 L -58 1.5 Z" fill="#dfe3e7" />
      <rect x="-20" y="3" width="40" height="2.6" rx="1.3" fill="#aab0b7" />
      <ellipse cx="0" cy="10" rx="62" ry="4" fill="var(--ink)" opacity="0.16" />
    </g>
  );
}

/** Loose sheet with handwriting suggested by ruled strokes. */
export function PaperSheet({ x = 0, y = 0, w = 70, h = 52, rot = 0, lines = 5, seed = 43, sketch = false }) {
  const rules = useMemo(() => {
    const r = makeRand(seed);
    return Array.from({ length: lines }, (_, i) => ({
      y: 10 + i * ((h - 16) / Math.max(1, lines - 1)),
      w: between(r, w * 0.4, w * 0.82),
    }));
  }, [w, h, lines, seed]);

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect width={w} height={h} rx="1.5" fill="url(#g-paper)" filter="url(#wet-soft)" />
      <rect width={w} height={h} rx="1.5" fill="none" stroke="#d9c7a4" strokeWidth="0.7" />
      {sketch ? (
        <g stroke="var(--ink-soft)" strokeWidth="0.9" fill="none" opacity="0.5">
          <circle cx={w * 0.28} cy={h * 0.35} r="7" />
          <circle cx={w * 0.66} cy={h * 0.3} r="5" />
          <circle cx={w * 0.48} cy={h * 0.68} r="6" />
          <path d={`M${w * 0.34} ${h * 0.39} L ${w * 0.61} ${h * 0.33}`} />
          <path d={`M${w * 0.3} ${h * 0.42} L ${w * 0.44} ${h * 0.62}`} />
          <path d={`M${w * 0.63} ${h * 0.35} L ${w * 0.52} ${h * 0.62}`} />
        </g>
      ) : (
        rules.map((l, i) => (
          <rect key={i} x="8" y={l.y} width={l.w} height="1.6" rx="0.8" fill="var(--ink-soft)" opacity="0.32" />
        ))
      )}
    </g>
  );
}

export function OpenNotebook({ x = 0, y = 0, scale = 1, seed = 47 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="3" rx="52" ry="4" fill="var(--ink)" opacity="0.13" />
      <path d="M-50 0 C -46 -10, -4 -11, -1 -6 L -1 0 Z" fill="#f7eedc" filter="url(#wet-soft)" />
      <path d="M50 0 C 46 -10, 4 -11, 1 -6 L 1 0 Z" fill="#fdf6e7" filter="url(#wet-soft)" />
      <path d="M-1 -6 L 1 -6 L 1 0 L -1 0 Z" fill="#d9c7a4" />
      <g stroke="var(--ink-soft)" strokeWidth="0.8" opacity="0.35">
        {[0, 1, 2, 3].map((i) => (
          <path key={`l${i}`} d={`M-44 ${-7 - i * 0.2} q 18 -1.6 38 -1.4`} fill="none" transform={`translate(0 ${i * 1.4})`} />
        ))}
      </g>
      <g stroke="var(--ink-soft)" strokeWidth="0.8" opacity="0.3" fill="none">
        <path d="M8 -8 q 16 -1.4 34 -1" />
        <path d="M8 -6 q 14 -1.2 30 -0.8" />
      </g>
      <path d="M-30 -9 l 5 -3 l 2 3" fill="none" stroke="var(--coral-deep)" strokeWidth="0.9" opacity="0.5" />
    </g>
  );
}

/** Desk lamp with a switchable pool of light. */
export function DeskLamp({ x = 0, y = 0, scale = 1, on = true, flicker = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {on && (
        <ellipse
          cx="14"
          cy="26"
          rx="62"
          ry="34"
          fill="url(#g-lamp)"
          className={flicker ? "anim-lampflicker" : undefined}
          style={flicker ? { animation: "lamp-flicker 5.5s ease-in-out infinite" } : undefined}
        />
      )}
      <ellipse cx="0" cy="2" rx="17" ry="4" fill="var(--ink)" opacity="0.18" />
      <ellipse cx="0" cy="0" rx="16" ry="4.5" fill="var(--timber-deep)" />
      <path d="M-2 -1 L -1 -34 L 2 -34 L 3 -1 Z" fill="#6d7a6f" />
      <path d="M0 -34 L 24 -46" stroke="#6d7a6f" strokeWidth="3.4" strokeLinecap="round" />
      <g transform="translate(24 -46) rotate(28)">
        <path d="M-15 -3 L 15 -3 L 10 15 L -10 15 Z" fill={on ? "#e2845c" : "#a9705a"} filter="url(#wet-soft)" />
        <path d="M-15 -3 L -7 -3 L -5 15 L -10 15 Z" fill="#fff" opacity="0.16" />
        <ellipse cx="0" cy="15" rx="10" ry="3" fill={on ? "#fff1cd" : "#5e5349"} />
        {on && <ellipse cx="0" cy="15" rx="10" ry="3" fill="#fff1cd" filter="url(#bloom-tight)" />}
      </g>
    </g>
  );
}

/** Hanging lantern for the village and the balcony. */
export function Lantern({ x = 0, y = 0, scale = 1, lit = true, hang = 22, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M0 ${-hang} L 0 -12`} stroke="var(--timber-dark)" strokeWidth="1.6" />
      <g
        style={{
          animation: `leaf-sway ${7 + delay}s ease-in-out ${delay}s infinite`,
          transformOrigin: `0px ${-hang}px`,
        }}
      >
        <path d="M-7 -12 L 7 -12 L 9 -11 L -9 -11 Z" fill="var(--timber-dark)" />
        <path d="M-7 -11 L 7 -11 L 6 6 L -6 6 Z" fill={lit ? "#ffd892" : "#6d6352"} opacity={lit ? 0.92 : 0.8} />
        {lit && (
          <>
            <ellipse cx="0" cy="-2" rx="4" ry="6" fill="#fff3cf" />
            <ellipse
              cx="0"
              cy="-2"
              rx="22"
              ry="22"
              fill="url(#g-lamp)"
              style={{ animation: `lamp-flicker ${4.5 + delay}s ease-in-out infinite` }}
            />
          </>
        )}
        <path d="M-6 6 L 6 6 L 7 8 L -7 8 Z" fill="var(--timber-dark)" />
        <path d="M-7 -11 L -4 -11 L -3.5 6 L -6 6 Z" fill="#fff" opacity="0.18" />
      </g>
    </g>
  );
}

/** A village house. Proportions vary by seed but the vocabulary is fixed. */
export function House({
  x = 0,
  y = 0,
  w = 70,
  h = 60,
  seed = 53,
  roof = "url(#g-terracotta)",
  wall = "url(#g-plaster)",
  windows = 2,
  lit = false,
  chimney = false,
}) {
  const r = useMemo(() => makeRand(seed), [seed]);
  const wins = useMemo(() => {
    const rr = makeRand(seed + 3);
    return Array.from({ length: windows }, (_, i) => ({
      x: w * (0.18 + (i / Math.max(1, windows)) * 0.62),
      y: h * between(rr, 0.3, 0.52),
      w: between(rr, 8, 12),
      h: between(rr, 10, 14),
      lit: lit && rr() > 0.25,
    }));
  }, [w, h, windows, seed, lit]);

  const eave = w * 0.12;

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y={-h} width={w} height={h} fill={wall} filter="url(#wet-soft)" />
      <rect y={-h} width={w * 0.3} height={h} fill="#000" opacity="0.07" />
      {chimney && (
        <>
          <rect x={w * 0.68} y={-h - 26} width="9" height="16" fill="#b98a6a" />
          <g opacity="0.45">
            {[0, 1].map((i) => (
              <ellipse
                key={i}
                cx={w * 0.72}
                cy={-h - 28}
                rx="5"
                ry="4"
                fill="#fff"
                style={{ animation: `smoke-curl ${7 + i * 2}s ease-out ${i * 3}s infinite` }}
              />
            ))}
          </g>
        </>
      )}
      <path d={`M${-eave} ${-h} L ${w / 2} ${-h - h * 0.38} L ${w + eave} ${-h} Z`} fill={roof} filter="url(#wet-soft)" />
      <path d={`M${-eave} ${-h} L ${w / 2} ${-h - h * 0.38} L ${w / 2} ${-h} Z`} fill="#fff" opacity="0.1" />
      {wins.map((win, i) => (
        <g key={i}>
          <rect x={win.x} y={-h + win.y} width={win.w} height={win.h} rx="1" fill={win.lit ? "#ffd58e" : "#6b7a86"} />
          {win.lit && (
            <rect
              x={win.x - 3}
              y={-h + win.y - 3}
              width={win.w + 6}
              height={win.h + 6}
              fill="#ffd58e"
              opacity="0.3"
              filter="url(#bloom-tight)"
            />
          )}
          <rect x={win.x} y={-h + win.y + win.h / 2 - 0.6} width={win.w} height="1.2" fill="var(--timber-dark)" opacity="0.7" />
          <rect x={win.x + win.w / 2 - 0.6} y={-h + win.y} width="1.2" height={win.h} fill="var(--timber-dark)" opacity="0.7" />
        </g>
      ))}
      <rect x={w * 0.42} y={-h * 0.28} width={w * 0.16} height={h * 0.28} rx="1" fill="var(--timber-deep)" />
    </g>
  );
}

/** Corkboard with pinned sheets — used for the study and the research studio. */
export function Corkboard({ x = 0, y = 0, w = 220, h = 150 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="3" fill="#c9a071" filter="url(#granulate)" />
      <rect width={w} height={h} rx="3" fill="none" stroke="var(--timber-deep)" strokeWidth="6" />
      <rect x="3" y="3" width={w - 6} height={h - 6} rx="2" fill="#000" opacity="0.06" />
    </g>
  );
}

export function Pin({ x = 0, y = 0, color = "var(--coral)" }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="3.4" fill={color} />
      <circle cx="-1" cy="-1" r="1.1" fill="#fff" opacity="0.6" />
    </g>
  );
}

/** Low stone wall / balcony railing. */
export function Railing({ x = 0, y = 0, w = 400, h = 56, posts = 11 }) {
  const step = w / posts;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y={h - 10} width={w} height="10" rx="2" fill="url(#g-timber-dark)" />
      {Array.from({ length: posts }, (_, i) => (
        <rect key={i} x={i * step + step * 0.3} y="8" width={step * 0.22} height={h - 16} rx="2" fill="var(--timber-deep)" />
      ))}
      <rect width={w} height="11" rx="4" fill="url(#g-timber)" />
      <rect width={w} height="3" rx="1.5" fill="#d8a16c" opacity="0.55" />
    </g>
  );
}

export { BOOK_COLOURS };
