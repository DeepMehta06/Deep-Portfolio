import { memo, useMemo } from "react";
import { makeRand, between } from "../../scenes/parts/rand.js";

/*
  The valley before dawn, in planes.

  Each plane is painted once, in its dawn colours, and from then on only moved
  or faded; a dark veil over the land is what makes it night. data-z is how
  close a plane is to the camera, data-rise how far it settles as the sun comes
  up. The loader drives both.
*/

const PEAKS = [
  [-40, 640], [140, 560], [300, 620], [470, 540], [650, 612],
  [820, 548], [1000, 622], [1180, 556], [1330, 618], [1480, 570],
];

/* The faces of each mountain that the sun reaches. */
const LIT_FACES = PEAKS.flatMap(([x, y], i) => {
  if (i % 2 === 0) return [];
  const [vx, vy] = x < 720 ? PEAKS[i + 1] : PEAKS[i - 1];
  const s = x < 720 ? 1 : -1;
  return `M${x} ${y} L${vx} ${vy} L${vx - s * 26} ${vy + 60} L${x + s * 46} ${y + 74} L${x + s * 10} ${y + 44} Z`;
});

const HOUSES = [
  [286, 702, 38, 26],
  [338, 708, 30, 22],
  [962, 712, 36, 26],
  [1018, 706, 30, 22],
  [1170, 700, 38, 28],
];

/* Two small causal graphs, drawn in the sky as constellations. */
const GRAPHS = [
  {
    nodes: [[176, 214], [262, 132], [352, 226], [438, 150], [300, 306]],
    edges: [[0, 1], [1, 2], [1, 3], [2, 4], [0, 4], [3, 4]],
  },
  {
    nodes: [[1000, 168], [1092, 246], [1160, 128], [1262, 206], [1186, 318]],
    edges: [[0, 1], [0, 2], [2, 3], [1, 4], [3, 4], [2, 1]],
  },
];

function Plane({ z, rise = 0, role, children }) {
  return (
    <div className="loader__plane" data-z={z}>
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        focusable="false"
        data-rise={rise}
        data-role={role}
      >
        {children}
      </svg>
    </div>
  );
}

const pine = (x, y, h) => {
  const w = h * 0.36;
  const tier = (top, half, drop) => `M${x} ${y - h * top} L${x + w * half} ${y - h * drop} L${x - w * half} ${y - h * drop} Z`;
  return `${tier(1, 0.5, 0.62)} ${tier(0.8, 0.76, 0.34)} ${tier(0.56, 1, 0.06)} M${x - h * 0.03} ${y - h * 0.08} h${h * 0.06} v${h * 0.1} h${-h * 0.06} Z`;
};

function LoaderScene() {
  const { stars, pines, glints } = useMemo(() => {
    const r = makeRand(4242);
    return {
      stars: Array.from({ length: 110 }, (_, i) => ({
        x: between(r, -20, 1460),
        y: between(r, 0, 500),
        r: between(r, 0.6, 2.1),
        o: between(r, 0.35, 1),
        delay: i % 5 === 0 ? -between(r, 0, 3) : null,
      })),
      pines: [
        ...Array.from({ length: 13 }, () => [between(r, -30, 244), between(r, 800, 846), between(r, 70, 168)]),
        ...Array.from({ length: 10 }, () => [between(r, 1246, 1480), between(r, 800, 850), between(r, 76, 172)]),
      ].sort((a, b) => a[1] - b[1]),
      glints: Array.from({ length: 13 }, (_, i) => ({
        y: 730 + i * 5.2,
        w: 34 + i * 10 + between(r, -10, 26),
        dx: between(r, -9, 9) * (1 + i * 0.16),
        delay: -between(r, 0, 3),
      })),
    };
  }, []);

  return (
    <>
      <Plane z={0.02} role="stars">
        <defs>
          <linearGradient id="ld-trail" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdf6e6" stopOpacity="0" />
            <stop offset="100%" stopColor="#fdf6e6" />
          </linearGradient>
        </defs>
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#fdf6e6"
            opacity={s.o}
            className={s.delay === null ? undefined : "loader__twinkle"}
            style={s.delay === null ? undefined : { animationDelay: `${s.delay}s` }}
          />
        ))}
        <path className="loader__meteor" d="M1210 70 L1080 148" stroke="url(#ld-trail)" strokeWidth="2.4" strokeLinecap="round" />
      </Plane>

      <Plane z={0.03} role="graphs">
        {GRAPHS.map((g, gi) => (
          <g key={gi}>
            {g.edges.map(([a, b], i) => (
              <path
                key={i}
                className="loader__edge"
                style={{ animationDelay: `${0.35 + i * 0.13 + gi * 0.08}s` }}
                pathLength="1"
                d={`M${g.nodes[a][0]} ${g.nodes[a][1]} L${g.nodes[b][0]} ${g.nodes[b][1]}`}
              />
            ))}
            {g.nodes.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 1 ? 4.4 : 3.2} fill="#fff4dc" />
            ))}
          </g>
        ))}
      </Plane>

      <Plane z={0.05} rise={400} role="sun">
        <defs>
          <radialGradient id="ld-glow">
            <stop offset="0%" stopColor="#ffe2b0" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#f9b67c" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#f0a070" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ld-sun">
            <stop offset="0%" stopColor="#fffbea" />
            <stop offset="72%" stopColor="#ffe9b8" />
            <stop offset="100%" stopColor="#ffd890" />
          </radialGradient>
        </defs>
        <circle cx="720" cy="506" r="540" fill="url(#ld-glow)" />
        <circle cx="720" cy="506" r="150" fill="#ffe9bd" opacity="0.1" />
        <circle cx="720" cy="506" r="100" fill="#ffe9bd" opacity="0.18" />
        <circle cx="720" cy="506" r="60" fill="url(#ld-sun)" />
      </Plane>

      <Plane z={0.08} role="clouds">
        <defs>
          <linearGradient id="ld-cloud" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffd3ae" stopOpacity="0" />
            <stop offset="45%" stopColor="#ffd9b8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffd3ae" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g fill="url(#ld-cloud)">
          <path d="M20 418 C120 404 200 414 300 402 S480 408 640 418 C520 428 420 422 320 428 S120 430 20 418 Z" />
          <path d="M820 380 C920 368 1040 376 1140 364 S1340 370 1430 380 C1320 390 1220 384 1120 390 S900 392 820 380 Z" />
          <path d="M900 446 C1000 436 1080 442 1160 434 S1330 438 1400 446 C1300 454 1200 450 1120 454 S960 456 900 446 Z" />
          <path d="M210 470 C290 460 380 466 450 458 S560 462 620 470 C540 478 470 474 400 478 S260 480 210 470 Z" />
        </g>
      </Plane>

      <Plane z={0.1} role="birds">
        <g fill="none" stroke="#453f62" strokeWidth="2.4" strokeLinecap="round">
          {[[0, 0, 1], [34, -16, 0.8], [62, 8, 0.9], [96, -22, 0.7], [-30, -20, 0.75]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${850 + x} ${436 + y}) scale(${s})`}>
              <path className="loader__wing" style={{ animationDelay: `${-i * 0.13}s` }} d="M-12 0 Q-6 -8 0 0 Q6 -8 12 0" />
            </g>
          ))}
        </g>
      </Plane>

      <Plane z={0.14} rise={44}>
        <path
          fill="#9b8fa8"
          d="M-60 606 C40 566 110 594 210 554 S400 596 520 572 S700 612 800 584 S980 604 1090 558 S1290 598 1380 566 L1520 586 V1000 H-60 Z"
        />
      </Plane>

      <Plane z={0.26} rise={76}>
        <defs>
          <linearGradient id="ld-face" gradientUnits="userSpaceOnUse" x1="0" y1="540" x2="0" y2="690">
            <stop offset="0%" stopColor="#f4b98f" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#f4b98f" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="ld-mist">
            <stop offset="0%" stopColor="#ffe6c8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ffe6c8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path fill="#66709a" d={`M${PEAKS.map((p) => p.join(" ")).join(" L")} L1540 640 V1060 H-100 V660 Z`} />
        {LIT_FACES.map((d, i) => (
          <path key={i} fill="url(#ld-face)" d={d} />
        ))}
        <ellipse cx="400" cy="676" rx="560" ry="40" fill="url(#ld-mist)" />
        <ellipse cx="1080" cy="684" rx="520" ry="36" fill="url(#ld-mist)" />
      </Plane>

      <Plane z={0.46} rise={100}>
        <path
          fill="#444c70"
          d="M-100 706 C160 656 320 726 520 696 C720 666 900 730 1100 698 C1280 670 1400 706 1540 690 V1080 H-100 Z"
        />
        <g fill="#2a2d48">
          {HOUSES.map(([x, y, w, h], i) => (
            <g key={i}>
              <path d={`M${x - 5} ${y} L${x + w / 2} ${y - h * 0.62} L${x + w + 5} ${y} Z`} />
              <rect x={x} y={y} width={w} height={h} />
            </g>
          ))}
        </g>
      </Plane>

      <Plane z={0.62} rise={116}>
        <defs>
          <linearGradient id="ld-lake" gradientUnits="userSpaceOnUse" x1="0" y1="722" x2="0" y2="830">
            <stop offset="0%" stopColor="#f0b48a" />
            <stop offset="45%" stopColor="#b98a93" />
            <stop offset="100%" stopColor="#56608a" />
          </linearGradient>
        </defs>
        <path fill="url(#ld-lake)" d="M-140 734 C200 722 420 730 720 726 S1260 730 1580 722 V1080 H-140 Z" />
      </Plane>

      <Plane z={0.62} rise={116} role="glints">
        <g fill="#fff1cd">
          {glints.map((g, i) => (
            <rect
              key={i}
              className="loader__glint"
              style={{ animationDelay: `${g.delay}s`, transformOrigin: `${720 + g.dx}px ${g.y}px` }}
              x={720 + g.dx - g.w / 2}
              y={g.y}
              width={g.w}
              height="2.3"
              rx="1.1"
            />
          ))}
        </g>
      </Plane>

      <Plane z={1} rise={150}>
        <g fill="#1f2238">
          {pines.map(([x, y, h], i) => (
            <path key={i} d={pine(x, y, h)} />
          ))}
        </g>
        <path fill="#262941" d="M-200 790 C200 756 420 808 700 784 C980 760 1200 814 1640 776 V1100 H-200 Z" />
        <g className="loader__cat" fill="#0a0a16">
          <path className="loader__cat-tail" d="M1118 797 C1152 799 1158 772 1144 760" />
          <path d="M1062 802 C1060 762 1072 738 1092 738 C1112 738 1124 762 1122 802 Z" />
          <circle cx="1092" cy="721" r="17" />
          <path d="M1078 711 L1080 692 L1092 705 Z M1092 705 L1104 692 L1106 711 Z" />
        </g>
      </Plane>

      <div className="loader__veil" data-role="veil" />

      <Plane z={0.46} rise={100}>
        {HOUSES.flatMap(([x, y, w, h], i) =>
          [0.22, 0.6].map((k, j) => (
            <rect
              key={`${i}${j}`}
              className="loader__lit"
              data-out={(0.3 + ((i * 2 + j * 3) % 7) * 0.085).toFixed(2)}
              x={x + w * k}
              y={y + h * 0.24}
              width="8"
              height="9"
              rx="1"
            />
          ))
        )}
      </Plane>
    </>
  );
}

export default memo(LoaderScene);
