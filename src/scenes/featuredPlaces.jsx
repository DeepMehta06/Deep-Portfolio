import { Bush, Cypress, Grass, PottedPlant } from "./parts/foliage.jsx";
import { Lantern } from "./parts/objects.jsx";

/*
  The three featured projects as buildings. Same rules as places.jsx: ground
  line at y 236, about 260 wide, and no lettering anywhere in the drawing.
*/

const glass = (x, y, w, h) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="1.5" fill="#43566a" />
    <rect x={x} y={y} width={w} height={h} rx="1.5" fill="var(--lamp)" className="place__glow-fill" />
    <rect x={x} y={y} width={w} height={h} rx="1.5" fill="none" stroke="url(#g-timber)" strokeWidth="3" />
    <rect x={x + w / 2 - 1.2} y={y} width="2.4" height={h} fill="url(#g-timber)" />
  </g>
);

/** ArchLens: a drawing office. The approved plan is pinned up and sealed. */
export function DrawingOffice({ active = false }) {
  return (
    <g className={`place ${active ? "is-active" : ""}`}>
      <ellipse cx="126" cy="236" rx="112" ry="11" fill="#6b5236" opacity="0.26" />

      <rect x="36" y="150" width="176" height="86" fill="url(#g-plaster)" filter="url(#wet-soft)" />
      <rect x="36" y="150" width="34" height="86" fill="#000" opacity="0.07" />

      {/* the overhanging studio floor, timber framed */}
      <rect x="26" y="76" width="196" height="78" fill="#f3e4c8" filter="url(#wet-soft)" />
      <rect x="26" y="76" width="38" height="78" fill="#000" opacity="0.06" />
      <g stroke="var(--timber-deep)" strokeWidth="5" fill="none">
        <path d="M26 76 H222 M26 154 H222 M28 76 V154 M220 76 V154 M78 76 V154" />
        <path d="M30 152 L76 80 M30 80 L52 116" strokeWidth="4" />
      </g>
      {[46, 90, 134, 178].map((x) => (
        <path key={x} d={`M${x} 156 v7 l9 -7 Z`} fill="var(--timber-deep)" />
      ))}

      {/* north light across the drawing floor */}
      <rect x="86" y="86" width="126" height="58" fill="#465a6e" />
      <rect x="86" y="86" width="126" height="58" fill="var(--lamp)" className="place__glow-fill" />

      {/* the plan on the board: four zones, one inked in and sealed */}
      <g transform="translate(103 91) rotate(-2)">
        <rect width="62" height="43" fill="#fdf7e9" />
        <g stroke="#5c7f95" strokeWidth="1.3" fill="none">
          <rect x="6" y="6" width="50" height="31" />
          <path d="M6 20 H34 M34 6 V37 M34 27 H56" />
        </g>
        <rect x="7" y="7" width="26" height="12" fill="var(--sage)" opacity="0.6" />
        <circle cx="51" cy="33" r="5" fill="var(--coral)" />
      </g>
      {/* a drafting lamp leaning over it */}
      <g stroke="#3d342b" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M194 143 L184 118 L172 106" />
      </g>
      <path d="M164 104 l14 -5 l3 9 l-13 5 Z" fill="var(--coral)" />
      <g fill="none" stroke="url(#g-timber)" strokeWidth="4">
        <rect x="86" y="86" width="126" height="58" />
      </g>
      <g stroke="url(#g-timber)" strokeWidth="2">
        <path d="M128 86 V144 M170 86 V144" stroke="#a97a4b" />
      </g>

      {/* roof with a skylight */}
      <path d="M12 78 L62 34 H186 L236 78 Z" fill="#7d8a93" filter="url(#wet-soft)" />
      <path d="M12 78 L62 34 H104 L72 78 Z" fill="#fff" opacity="0.12" />
      <path d="M118 44 h44 l8 24 h-60 Z" fill="#a9c3d2" stroke="#5c676f" strokeWidth="2.4" />
      <path d="M140 44 V68" stroke="#5c676f" strokeWidth="2" />
      <rect x="78" y="22" width="14" height="22" fill="#b98a6a" />

      <rect x="112" y="184" width="32" height="52" rx="2" fill="url(#g-timber-dark)" />
      <circle cx="138" cy="211" r="2.3" fill="#e8c27a" />
      {glass(56, 180, 34, 30)}
      {glass(162, 180, 34, 30)}

      {/* the lens, hung out over the street as a shop sign */}
      <path d="M222 100 H254" stroke="var(--timber-dark)" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(246 101)">
        <g className="place__swing">
          <path d="M0 0 V9" stroke="var(--timber-dark)" strokeWidth="1.5" />
          <circle cy="24" r="14.5" fill="#cfe3ea" stroke="#a9722f" strokeWidth="4" />
          <path d="M-8 19 a10 10 0 0 1 8 -5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M9 35 L17 48" stroke="#7a4f22" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>

      <Bush x={0} y={236} w={56} h={34} seed={341} />
      <PottedPlant x={206} y={236} scale={0.85} seed={343} />
      <Grass x={60} y={238} w={150} count={20} seed={345} h={10} />
    </g>
  );
}

const WHEEL_SPOKES = [0, 45, 90, 135];

function Wheel({ stroke, blueprint = false }) {
  return (
    <g className="place__wheel">
      <circle r="31" fill="none" stroke={stroke} strokeWidth={blueprint ? 1.8 : 5} />
      {!blueprint && <circle r="22" fill="none" stroke={stroke} strokeWidth="2" />}
      {WHEEL_SPOKES.map((a) => (
        <path key={a} d="M-31 0 H31" transform={`rotate(${a})`} stroke={stroke} strokeWidth={blueprint ? 1.5 : 3} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x="-4.5"
          y="-39"
          width="9"
          height="9"
          transform={`rotate(${i * 30})`}
          fill={blueprint ? "none" : "#8a5f36"}
          stroke={blueprint ? stroke : "none"}
          strokeWidth="1.4"
        />
      ))}
      <circle r="4.5" fill={blueprint ? "none" : "#5f4228"} stroke={stroke} strokeWidth="1.6" />
    </g>
  );
}

/** CausalTwin: a working mill, and the drawn twin that is tested first. */
export function TwinMills({ active = false }) {
  const ink = "#3f7391";
  return (
    <g className={`place ${active ? "is-active" : ""}`}>
      <ellipse cx="128" cy="236" rx="128" ry="11" fill="#6b5236" opacity="0.24" />

      <rect x="16" y="120" width="76" height="116" fill="url(#g-plaster)" filter="url(#wet-soft)" />
      <rect x="16" y="120" width="22" height="116" fill="#000" opacity="0.07" />
      <rect x="16" y="196" width="76" height="40" fill="#a99b86" filter="url(#wet-soft)" />
      <path d="M6 122 L54 74 L102 122 Z" fill="url(#g-terracotta)" filter="url(#wet-soft)" />
      <path d="M6 122 L54 74 V122 Z" fill="#fff" opacity="0.12" />
      {glass(40, 140, 28, 30)}
      <path d="M44 236 v-26 a10 10 0 0 1 20 0 v26 Z" fill="url(#g-timber-dark)" />

      {/* the twin, in blueprint line */}
      <g className="place__twin" fill="#d7e8ee" fillOpacity="0.5" stroke={ink} strokeWidth="1.8" strokeDasharray="6 3">
        <rect x="164" y="120" width="76" height="116" />
        <path d="M154 122 L202 74 L250 122 Z" />
        <rect x="188" y="140" width="28" height="30" />
        <path d="M192 236 v-26 a10 10 0 0 1 20 0 v26" />
        <path d="M202 140 V170 M164 196 H240" strokeWidth="1.2" />
      </g>

      {/* the graph both of them share */}
      <g className="place__graph">
        <path d="M54 58 L100 34 L152 40 L202 58 M100 34 L128 66 L152 40 M54 58 L128 66 L202 58" fill="none" stroke="var(--coral-deep)" strokeWidth="1.8" pathLength="1" />
        {[
          [54, 58, "var(--sage)"],
          [100, 34, "var(--coral)"],
          [152, 40, "var(--sage)"],
          [128, 66, "var(--peach)"],
          [202, 58, "var(--sage)"],
        ].map(([cx, cy, f], i) => (
          <circle key={i} cx={cx} cy={cy} r="5.2" fill={f} stroke="#fdf6e6" strokeWidth="1.8" />
        ))}
      </g>

      {/* the race that turns both wheels */}
      <path d="M84 224 C104 216 152 216 172 224 L178 242 H78 Z" fill="#86b4c5" />
      <path d="M92 230 H164 M100 236 H150" stroke="#e4f1f4" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
      <g transform="translate(98 200) scale(0.86)">
        <Wheel stroke="#7a5230" />
      </g>
      <g transform="translate(158 200) scale(0.86)">
        <Wheel stroke={ink} blueprint />
      </g>

      <Bush x={-14} y={236} w={48} h={30} seed={351} />
      <Cypress x={-8} y={232} h={62} w={17} />
      <Grass x={176} y={239} w={80} count={14} seed={355} h={9} />
    </g>
  );
}

/* MediaPipe's 21 hand keypoints, posed as an open palm. */
const HAND = [
  [130, 92],
  [112, 84], [98, 72], [88, 61], [79, 52],
  [118, 58], [113, 41], [110, 29], [107, 18],
  [130, 55], [130, 36], [130, 23], [130, 11],
  [142, 58], [146, 41], [149, 29], [151, 18],
  [152, 65], [160, 52], [166, 43], [171, 34],
];
const BONES = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [0, 17], [17, 18], [18, 19], [19, 20],
];

/** SignBridge: a bridge, and above it the hand as the model sees it. */
export function BridgeCrossing({ active = false }) {
  return (
    <g className={`place ${active ? "is-active" : ""}`}>
      {/* water, and the bridge's own reflection in it */}
      <path d="M22 214 C70 206 190 206 238 214 L262 240 C200 250 60 250 -2 240 Z" fill="#82b0c2" filter="url(#wet-soft)" />
      <path d="M74 216 a56 18 0 0 0 112 0 Z" fill="#54808f" opacity="0.5" />
      <g stroke="#e8f3f5" strokeWidth="2" strokeLinecap="round" opacity="0.8">
        <path d="M104 226 H156 M92 234 H128 M144 238 H182 M30 230 H58 M206 230 H230" />
      </g>

      {/* banks */}
      <path d="M-14 240 C-12 200 10 178 42 172 L64 236 Z" fill="#7f9455" filter="url(#wet-soft)" />
      <path d="M274 240 C272 200 250 178 218 172 L196 236 Z" fill="#74894d" filter="url(#wet-soft)" />

      {/* the arch */}
      <path
        d="M10 188 C60 138 200 138 250 188 L250 218 H190 A60 52 0 0 0 70 218 H10 Z"
        fill="#cdbb9b"
        filter="url(#wet-soft)"
      />
      <path d="M190 218 A60 52 0 0 0 70 218" fill="none" stroke="#a08c6c" strokeWidth="7" strokeDasharray="13 2.5" />
      <path d="M10 188 C60 138 200 138 250 188" fill="none" stroke="#e6d8bb" strokeWidth="8" strokeLinecap="round" />
      <g stroke="#ab9878" strokeWidth="1.4" opacity="0.7">
        <path d="M30 194 h20 M24 206 h24 M212 194 h20 M212 206 h26 M112 158 h16 M138 157 h18" />
      </g>
      <g stroke="#b7a483" strokeWidth="4">
        {[40, 72, 104, 156, 188, 220].map((x) => {
          const y = 188 - 38 * (1 - Math.pow((x - 130) / 120, 2));
          return <path key={x} d={`M${x} ${y} v-13`} />;
        })}
      </g>
      <path d="M36 162 C80 128 180 128 224 162" fill="none" stroke="#e6d8bb" strokeWidth="4.5" strokeLinecap="round" />

      {/* a lamp at each end */}
      {[24, 236].map((x, i) => (
        <g key={x}>
          <rect x={x - 2} y="142" width="4" height="42" fill="var(--timber-dark)" />
          <Lantern x={x} y={146} scale={0.85} lit hang={13} delay={0.4 + i} />
        </g>
      ))}

      <ellipse className="place__halo" cx="130" cy="56" rx="78" ry="66" fill="url(#g-lamp)" />
      <g className="place__hand">
        <g stroke="var(--coral-press)" strokeWidth="2.8" strokeLinecap="round">
          {BONES.map(([a, b]) => (
            <path key={`${a}-${b}`} d={`M${HAND[a][0]} ${HAND[a][1]} L${HAND[b][0]} ${HAND[b][1]}`} />
          ))}
        </g>
        {HAND.map(([x, y], i) => (
          <circle
            key={i}
            className="place__key"
            style={{ animationDelay: `${(i % 4) * 0.16 + Math.floor(i / 4) * 0.09}s` }}
            cx={x}
            cy={y}
            r={i === 0 ? 5 : 3.7}
            fill="#fdf6e6"
            stroke="var(--coral-press)"
            strokeWidth="1.8"
          />
        ))}
      </g>

      <Bush x={-22} y={238} w={50} h={30} seed={361} />
      <Bush x={236} y={238} w={48} h={28} seed={363} />
    </g>
  );
}
