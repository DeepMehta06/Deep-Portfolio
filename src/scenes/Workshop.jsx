import { Layer } from "../world/Scene.jsx";
import { Wall, WindowFrame, Shelf, BookRow, BookStack, Mug, PaperSheet } from "./parts/objects.jsx";
import { PottedPlant, HangingPlant, LeafMass, Vine } from "./parts/foliage.jsx";

const WIN = { x: 1136, y: 226, w: 250, h: 208 };
const PAR = "xMinYMax slice";

/* Each station in the workshop is wrapped in this, so the one the reader
   is on lifts slightly and warms up while the rest stay where they are. */
function Station({ id, active, children, x = 0, y = 0 }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      className={`station ${active === id ? "is-active" : ""}`}
      data-station={id}
    >
      <g className="station__glow">
        <ellipse cx="0" cy="-26" rx="92" ry="64" fill="url(#g-lamp)" opacity="0.85" />
      </g>
      <g className="station__body">{children}</g>
    </g>
  );
}

function Pegboard({ x, y, w = 364, h = 300 }) {
  const dots = [];
  for (let r = 0; r < Math.floor(h / 26); r += 1) {
    for (let c = 0; c < Math.floor(w / 26); c += 1) {
      dots.push(<circle key={`${r}-${c}`} cx={16 + c * 26} cy={16 + r * 26} r="2.1" fill="#8a6a4a" opacity="0.5" />);
    }
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="3" fill="#cfa877" filter="url(#granulate)" />
      <rect width={w} height={h} rx="3" fill="none" stroke="var(--timber-deep)" strokeWidth="6" />
      {dots}
      {/* tools on hooks */}
      <g stroke="#6f7a80" strokeLinecap="round" fill="none">
        <path d="M46 38 L 46 104" strokeWidth="7" />
        <path d="M38 38 q 8 -12 16 0" strokeWidth="6" />
        <path d="M100 40 L 100 118" strokeWidth="5" />
        <rect x="92" y="112" width="16" height="26" rx="3" fill="#a9622f" stroke="none" />
        <path d="M156 42 L 156 96" strokeWidth="4" />
        <path d="M148 96 L 164 96 L 160 126 L 152 126 Z" fill="#8c949a" stroke="none" />
      </g>
      <g transform="translate(208 42)">
        <path d="M0 0 L 58 0 L 58 10 L 0 10 Z" fill="#b8c0c6" />
        <path d="M4 10 L 54 10 L 50 78 L 8 78 Z" fill="none" stroke="#9aa2a8" strokeWidth="3" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M8 ${24 + i * 14} L 50 ${24 + i * 14}`} stroke="#9aa2a8" strokeWidth="2" />
        ))}
      </g>
      <g transform="translate(286 46)">
        <path d="M0 0 L 0 96" stroke="#7d868c" strokeWidth="4" strokeLinecap="round" />
        <path d="M-14 96 L 14 96 L 10 118 L -10 118 Z" fill="#c98a4e" />
      </g>
    </g>
  );
}

/**
 * The workshop — bright afternoon.
 *
 * The room is deliberately empty down its middle: that is the channel the
 * reader's column of text scrolls through, so the tools stay visible on
 * both sides of the words the whole way down.
 */
export default function Workshop({ active = null }) {
  return (
    <>
      <Layer depth={0.04}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/* distant rooftops through the high window */}
          <clipPath id="shop-view">
            <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
          </clipPath>
          <g clipPath="url(#shop-view)">
            <g filter="url(#far-deep)" opacity="0.8">
              <path
                d={`M${WIN.x - 10} ${WIN.y + 150} L ${WIN.x + 60} ${WIN.y + 104} L ${WIN.x + 130} ${WIN.y + 148}
                    L ${WIN.x + 196} ${WIN.y + 96} L ${WIN.x + 262} ${WIN.y + 146} L ${WIN.x + 262} ${WIN.y + 220}
                    L ${WIN.x - 10} ${WIN.y + 220} Z`}
                fill="url(#g-hill-far)"
              />
            </g>
            <g opacity="0.75" filter="url(#far)">
              <rect x={WIN.x + 24} y={WIN.y + 150} width="38" height="60" fill="#e0cfb4" />
              <path d={`M${WIN.x + 18} ${WIN.y + 150} l 25 -18 l 25 18 z`} fill="#c98a6a" />
              <rect x={WIN.x + 92} y={WIN.y + 162} width="30" height="48" fill="#ded0b8" />
              <path d={`M${WIN.x + 86} ${WIN.y + 162} l 21 -15 l 21 15 z`} fill="#bd7f5f" />
              <rect x={WIN.x + 164} y={WIN.y + 156} width="42" height="54" fill="#e3d4bb" />
              <path d={`M${WIN.x + 158} ${WIN.y + 156} l 27 -17 l 27 17 z`} fill="#c98a6a" />
            </g>
            <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="var(--light-warm)" opacity="0.22" />
          </g>

          <Wall x={-600} y={-500} w={2700} h={1230} holes={[WIN]} />
          {/* a band of painted wainscot keeps the middle of the wall from
              reading as an empty page */}
          <rect x="-600" y="606" width="2700" height="124" fill="#d9c3a0" opacity="0.55" />
          <rect x="-600" y="606" width="2700" height="5" fill="var(--timber)" opacity="0.5" />

          <rect x="-600" y="730" width="2700" height="400" fill="#9d7850" />
          <rect x="-600" y="730" width="2700" height="6" fill="#d8a16c" opacity="0.45" />
          {/* floorboards running back into the room */}
          <g opacity="0.22">
            {Array.from({ length: 14 }, (_, i) => (
              <rect key={i} x={i * 160 - 300} y="736" width="3" height="180" fill="#4a3320" />
            ))}
          </g>
          <rect x="-600" y="730" width="2700" height="200" fill="url(#g-floorfade)" opacity="0.4" />

          <WindowFrame {...WIN} cols={3} rows={2} frame={11} />
        </svg>
      </Layer>

      {/* ── left bay ── */}
      <Layer depth={0.16}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <Pegboard x={44} y={238} />

          {/* workbench */}
          <rect x="-120" y="648" width="620" height="22" rx="3" fill="url(#g-timber)" />
          <rect x="-120" y="648" width="620" height="5" fill="#dba76f" opacity="0.6" />
          <rect x="-120" y="670" width="620" height="10" fill="#000" opacity="0.16" />
          <rect x="36" y="680" width="18" height="150" fill="url(#g-timber-dark)" />
          <rect x="430" y="680" width="18" height="150" fill="url(#g-timber-dark)" />
          <rect x="-120" y="700" width="620" height="8" fill="var(--timber-deep)" opacity="0.5" />
        </svg>
      </Layer>

      {/* ── right bay ── */}
      <Layer depth={0.16}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <Shelf x={1028} y={474} w={240} />
          <BookRow x={1042} y={474} w={110} seed={211} h={42} />
          <BookStack x={1166} y={474} count={3} seed={223} maxW={48} />

          <rect x="1300" y="520" width="140" height="22" rx="3" fill="url(#g-timber)" />
          <PottedPlant x={1352} y={520} scale={1.05} seed={227} leaves={10} />
          <HangingPlant x={1052} y={196} scale={1.1} seed={229} trail={82} />

          {/* crates stacked under the shelf */}
          <g transform="translate(1286 648)">
            <rect x="-64" y="-72" width="128" height="72" rx="2" fill="#c08f5c" />
            <rect x="-64" y="-72" width="128" height="72" rx="2" fill="none" stroke="var(--timber-deep)" strokeWidth="4" />
            <path d="M-64 -46 H64 M-64 -24 H64" stroke="var(--timber-deep)" strokeWidth="3" opacity="0.5" />
            <rect x="-48" y="-128" width="96" height="56" rx="2" fill="#cb9d68" />
            <rect x="-48" y="-128" width="96" height="56" rx="2" fill="none" stroke="var(--timber-deep)" strokeWidth="4" />
          </g>

          <rect x="980" y="648" width="620" height="22" rx="3" fill="url(#g-timber)" />
          <rect x="980" y="648" width="620" height="5" fill="#dba76f" opacity="0.6" />
          <rect x="980" y="670" width="620" height="10" fill="#000" opacity="0.16" />
          <rect x="1016" y="680" width="18" height="150" fill="url(#g-timber-dark)" />
        </svg>
      </Layer>

      {/* ── the six stations ── */}
      <Layer depth={0.3}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <Station id="notebook" active={active} x={60} y={648}>
            <ellipse cx="22" cy="2" rx="46" ry="5" fill="#000" opacity="0.18" />
            <g transform="rotate(-4)">
              <rect x="-18" y="-58" width="80" height="58" rx="3" fill="#8a6a52" />
              <rect x="-14" y="-62" width="80" height="58" rx="3" fill="#f6ecd9" />
              <g stroke="var(--ink-soft)" strokeWidth="1.4" opacity="0.4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <path key={i} d={`M-4 ${-50 + i * 9} H 54`} />
                ))}
              </g>
              <rect x="-14" y="-62" width="7" height="58" fill="#c0784f" />
            </g>
            <path d="M58 -8 L 92 -46" stroke="#d8b26a" strokeWidth="4" strokeLinecap="round" />
            <path d="M92 -46 l 7 -8 l 3 5 z" fill="#4a3f35" />
          </Station>

          <Station id="bench" active={active} x={222} y={648}>
            <ellipse cx="0" cy="2" rx="56" ry="5" fill="#000" opacity="0.18" />
            <rect x="-56" y="-10" width="112" height="10" rx="2" fill="#7d868c" />
            <g stroke="#6f8a7b" strokeWidth="2" opacity="0.85">
              <path d="M-38 -14 L -8 -52 M-38 -14 L -8 -84 M2 -52 L -8 -52 M-8 -52 L 32 -34 M-8 -84 L 32 -34 M-8 -84 L 34 -76 M32 -34 L 34 -76" />
            </g>
            {[
              [-38, -14], [-8, -52], [-8, -84], [32, -34], [34, -76],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="6.5" fill={i % 2 ? "var(--coral)" : "var(--sage)"} stroke="#fdf6e6" strokeWidth="1.6" />
            ))}
          </Station>

          <Station id="catalogue" active={active} x={372} y={648}>
            <ellipse cx="0" cy="2" rx="52" ry="5" fill="#000" opacity="0.18" />
            <rect x="-48" y="-104" width="96" height="104" rx="3" fill="url(#g-timber)" />
            <rect x="-48" y="-104" width="96" height="104" rx="3" fill="none" stroke="var(--timber-deep)" strokeWidth="3" />
            {[0, 1, 2].map((r) =>
              [0, 1].map((c) => (
                <g key={`${r}${c}`} transform={`translate(${-42 + c * 45} ${-98 + r * 33})`}>
                  <rect width="39" height="27" rx="2" fill="#dcb98a" />
                  <rect y="0" width="39" height="27" rx="2" fill="none" stroke="var(--timber-deep)" strokeWidth="1.5" />
                  <rect x="13" y="11" width="13" height="5" rx="2.5" fill="var(--timber-dark)" />
                </g>
              ))
            )}
            {/* one drawer open, cards fanning out */}
            <g transform="translate(-42 -32)">
              <rect width="39" height="27" rx="2" fill="#e8c79a" />
              <g>
                <rect x="4" y="-9" width="30" height="12" rx="1" fill="#fbf4e6" transform="rotate(-7 19 -3)" />
                <rect x="7" y="-13" width="30" height="12" rx="1" fill="#fdf8ec" transform="rotate(3 22 -7)" />
              </g>
            </g>
          </Station>

          <Station id="instruments" active={active} x={1086} y={648}>
            <ellipse cx="0" cy="2" rx="58" ry="5" fill="#000" opacity="0.18" />
            <rect x="-56" y="-78" width="112" height="78" rx="4" fill="#6f7a74" />
            <rect x="-56" y="-78" width="112" height="78" rx="4" fill="none" stroke="#4e5a55" strokeWidth="3" />
            {[-30, 2].map((cx, i) => (
              <g key={i} transform={`translate(${cx} -46)`}>
                <circle r="17" fill="#f3e6cd" />
                <circle r="17" fill="none" stroke="#4e5a55" strokeWidth="2.5" />
                <path d={`M0 0 L ${i ? 9 : -6} ${i ? -11 : -13}`} stroke="var(--coral-deep)" strokeWidth="2" strokeLinecap="round" />
                <circle r="2.2" fill="#4e5a55" />
              </g>
            ))}
            <g transform="translate(26 -70)">
              {[0, 1, 2].map((i) => (
                <rect key={i} x={i * 9} y="0" width="5" height="18" rx="2" fill={i === 1 ? "var(--peach)" : "#b7c2bb"} />
              ))}
            </g>
            {/* a strip chart, the needle's trace */}
            <path d="M-46 -16 L -30 -22 L -18 -12 L -4 -26 L 10 -15 L 26 -24 L 46 -18" fill="none" stroke="var(--peach)" strokeWidth="2" strokeLinecap="round" />
          </Station>

          <Station id="rack" active={active} x={1246} y={648}>
            <ellipse cx="0" cy="2" rx="46" ry="5" fill="#000" opacity="0.18" />
            <rect x="-40" y="-116" width="80" height="116" rx="3" fill="#59616b" />
            <rect x="-40" y="-116" width="80" height="116" rx="3" fill="none" stroke="#3f464e" strokeWidth="3" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(-32 ${-108 + i * 27})`}>
                <rect width="64" height="20" rx="2" fill="#737d88" />
                <circle cx="54" cy="10" r="3" fill={i === 1 ? "var(--sage)" : "var(--peach)"}>
                  <animate attributeName="opacity" values="1;0.3;1" dur={`${2 + i * 0.7}s`} repeatCount="indefinite" />
                </circle>
                <g fill="#4f5861">
                  {[0, 1, 2, 3, 4].map((j) => (
                    <rect key={j} x={6 + j * 8} y="6" width="5" height="8" rx="1" />
                  ))}
                </g>
              </g>
            ))}
          </Station>

          <Station id="monitor" active={active} x={1392} y={648}>
            <ellipse cx="0" cy="2" rx="52" ry="5" fill="#000" opacity="0.18" />
            <rect x="-16" y="-14" width="32" height="14" rx="2" fill="#b9bfc5" />
            <rect x="-48" y="-92" width="96" height="78" rx="6" fill="#cfd5da" />
            <rect x="-48" y="-92" width="96" height="78" rx="6" fill="none" stroke="#a8b0b6" strokeWidth="2" />
            <rect x="-39" y="-84" width="78" height="60" rx="3" fill="#2b3a44" />
            {/* a tiny working interface, drawn as blocks not as fake words */}
            <rect x="-33" y="-78" width="30" height="5" rx="2.5" fill="var(--peach)" />
            <rect x="-33" y="-68" width="66" height="4" rx="2" fill="#7fa8bd" opacity="0.8" />
            <rect x="-33" y="-60" width="48" height="4" rx="2" fill="#7fa8bd" opacity="0.6" />
            <rect x="-33" y="-48" width="30" height="21" rx="2" fill="#44616f" />
            <rect x="1" y="-48" width="32" height="21" rx="2" fill="#44616f" />
            <rect x="-29" y="-42" width="22" height="3" rx="1.5" fill="var(--sage)" />
            <rect x="5" y="-42" width="18" height="3" rx="1.5" fill="var(--coral)" />
            <rect x="-39" y="-84" width="34" height="60" fill="#fff" opacity="0.06" />
          </Station>

          <Mug x={508} y={648} scale={0.82} steam />
          <PaperSheet x={1004} y={592} w={66} h={48} rot={5} seed={233} sketch />
        </svg>
      </Layer>

      <Layer depth={0.8}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <g filter="url(#wet)" opacity="0.85">
            <LeafMass x={-120} y={-80} w={300} h={210} count={16} seed={241} scale={1.8} fill="#44603e" dark="#2f452c" origin="10% 0%" />
          </g>
          <g transform="translate(1430 120)">
            <Vine from={[0, -40]} p1={[-56, 80]} p2={[30, 160]} to={[-30, 262]} leaves={11} scale={0.78} seed={247} origin="0px -40px" />
          </g>
        </svg>
      </Layer>
    </>
  );
}
