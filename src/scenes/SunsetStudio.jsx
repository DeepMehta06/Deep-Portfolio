import { Layer } from "../world/Scene.jsx";
import {
  Wall,
  WindowFrame,
  Shelf,
  BookRow,
  BookStack,
  Mug,
  DeskLamp,
  PaperSheet,
  Pin,
} from "./parts/objects.jsx";
import { PottedPlant, Vine, LeafMass } from "./parts/foliage.jsx";
import { House, Lantern } from "./parts/objects.jsx";

const WIN = { x: 928, y: 236, w: 404, h: 332 };
const PAR = "xMaxYMax slice";

/* A chart taped to the wall. The shape of the curve is decorative; the real
   figure from the research sits in the content as an actual image. */
function WallChart({ x, y, w = 128, h = 96, seed = 0 }) {
  const pts = [
    [0.04, 0.72], [0.18, 0.54], [0.3, 0.63], [0.44, 0.34],
    [0.58, 0.46], [0.72, 0.22], [0.86, 0.33], [0.97, 0.16],
  ];
  const d = pts.map(([px, py], i) => `${i ? "L" : "M"}${px * w} ${py * h}`).join(" ");
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="2" fill="#fdf7e9" filter="url(#wet-soft)" />
      <rect width={w} height={h} rx="2" fill="none" stroke="#d9c7a4" strokeWidth="0.9" />
      <g stroke="var(--ink-soft)" strokeWidth="0.6" opacity="0.3">
        {[0.25, 0.5, 0.75].map((f) => (
          <path key={f} d={`M6 ${h * f} H ${w - 6}`} />
        ))}
      </g>
      <path d={d} fill="none" stroke={seed % 2 ? "var(--coral-deep)" : "var(--sage)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill={seed % 2 ? "var(--coral)" : "var(--sage)"} opacity="0.12" />
      <path d={`M6 ${h - 6} H ${w - 6} M6 6 V ${h - 6}`} stroke="var(--ink-soft)" strokeWidth="1" opacity="0.5" fill="none" />
      <Pin x={w / 2} y={3} color={seed % 2 ? "var(--coral)" : "var(--sage)"} />
    </g>
  );
}

/**
 * The research studio — sunset.
 *
 * Mirror of the study: the window is on the far side now, the sun is low
 * and coming almost level through it, and the desk is covered in working
 * paper rather than a book being read for pleasure.
 */
export default function SunsetStudio() {
  return (
    <>
      <Layer depth={0.04}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <clipPath id="studio-view">
            <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
          </clipPath>
          <g clipPath="url(#studio-view)">
            <g filter="url(#far-deep)" opacity="0.8">
              <path
                d={`M${WIN.x - 10} ${WIN.y + 214} L ${WIN.x + 70} ${WIN.y + 140} L ${WIN.x + 150} ${WIN.y + 198}
                    L ${WIN.x + 236} ${WIN.y + 112} L ${WIN.x + 330} ${WIN.y + 196} L ${WIN.x + 420} ${WIN.y + 150}
                    L ${WIN.x + 420} ${WIN.y + 342} L ${WIN.x - 10} ${WIN.y + 342} Z`}
                fill="url(#g-mountain-sunset)"
              />
            </g>
            <g filter="url(#far)" opacity="0.9">
              <path
                d={`M${WIN.x - 10} ${WIN.y + 250} C ${WIN.x + 110} ${WIN.y + 218}, ${WIN.x + 230} ${WIN.y + 268}, ${WIN.x + 420} ${WIN.y + 238}
                    L ${WIN.x + 420} ${WIN.y + 342} L ${WIN.x - 10} ${WIN.y + 342} Z`}
                fill="#7d7f7e"
              />
              <g opacity="0.95">
                <House x={WIN.x + 40} y={WIN.y + 268} w={46} h={34} seed={501} windows={2} lit />
                <House x={WIN.x + 112} y={WIN.y + 274} w={38} h={28} seed={503} windows={1} lit chimney />
                <House x={WIN.x + 220} y={WIN.y + 266} w={50} h={36} seed={505} windows={2} lit />
                <House x={WIN.x + 300} y={WIN.y + 272} w={40} h={30} seed={507} windows={1} lit />
              </g>
            </g>
            {/* the sun sitting on the ridge */}
            <circle cx={WIN.x + 268} cy={WIN.y + 170} r="34" fill="#ffd9a0" opacity="0.9" filter="url(#bloom)" />
            <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#f0a165" opacity="0.26" />
          </g>

          <Wall x={-600} y={-500} w={2700} h={1230} holes={[WIN]} fill="#e2cdb0" />

          {/* the long shadow the low sun throws back into the room */}
          <path
            d={`M${WIN.x} ${WIN.y + WIN.h} L ${WIN.x + WIN.w} ${WIN.y + WIN.h} L 420 900 L -180 900 Z`}
            fill="#ffb978"
            opacity="0.2"
            filter="url(#far-deep)"
          />

          <rect x="-600" y="730" width="2700" height="400" fill="#6f553a" />
          <rect x="-600" y="730" width="2700" height="6" fill="#c08f5c" opacity="0.5" />
          <rect x="-600" y="730" width="2700" height="220" fill="url(#g-floorfade-sunset)" opacity="0.4" />

          <WindowFrame {...WIN} cols={3} rows={2} frame={14} />
        </svg>
      </Layer>

      <Layer depth={0.15}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/* the working wall */}
          <WallChart x={318} y={212} w={150} h={106} seed={1} />
          <WallChart x={500} y={246} w={122} h={88} seed={2} />
          <WallChart x={392} y={356} w={134} h={94} seed={3} />
          <g transform="translate(560 362)">
            <PaperSheet x={0} y={0} w={96} h={72} rot={3} seed={511} sketch />
            <Pin x={48} y={2} color="var(--peach)" />
          </g>
          {/* a thread run between two pinned results */}
          <path d="M393 265 C 470 300, 500 330, 460 403" fill="none" stroke="var(--coral)" strokeWidth="1.2" opacity="0.5" strokeDasharray="4 4" />

          <Shelf x={660} y={330} w={210} />
          <BookRow x={674} y={330} w={120} seed={513} h={44} />
          <BookStack x={806} y={330} count={3} seed={515} maxW={46} />
          <Shelf x={660} y={470} w={210} brackets={false} />
          <BookRow x={674} y={470} w={88} seed={517} h={40} />
          <PottedPlant x={824} y={470} scale={0.8} seed={519} leaves={9} />

          <Lantern x={214} y={210} scale={1.1} lit hang={74} delay={1.2} />
          <rect x="212" y="120" width="4" height="74" fill="var(--timber-dark)" />
        </svg>
      </Layer>

      <Layer depth={0.34}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/* the research desk */}
          <rect x="180" y="652" width="1180" height="22" rx="3" fill="url(#g-timber)" />
          <rect x="180" y="652" width="1180" height="5" fill="#dba76f" opacity="0.55" />
          <rect x="180" y="674" width="1180" height="10" fill="#000" opacity="0.18" />
          <rect x="250" y="684" width="18" height="150" fill="url(#g-timber-dark)" />
          <rect x="1250" y="684" width="18" height="150" fill="url(#g-timber-dark)" />

          {/* drawers */}
          <g transform="translate(900 684)">
            <rect width="190" height="150" fill="#9a7449" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(8 ${8 + i * 47})`}>
                <rect width="174" height="40" rx="2" fill="#b08455" />
                <rect width="174" height="40" rx="2" fill="none" stroke="var(--timber-deep)" strokeWidth="1.5" />
                <rect x="74" y="17" width="26" height="6" rx="3" fill="var(--timber-dark)" />
              </g>
            ))}
          </g>

          <PaperSheet x={300} y={588} w={104} h={64} rot={-5} seed={521} lines={5} />
          <PaperSheet x={398} y={596} w={96} h={56} rot={4} seed={523} sketch />
          <PaperSheet x={500} y={600} w={88} h={52} rot={-2} seed={525} lines={4} />
          <BookStack x={620} y={652} count={4} seed={527} maxW={76} />
          <Mug x={740} y={632} scale={0.92} steam body="#a9704e" />
          <DeskLamp x={1120} y={652} scale={1.15} on flicker />
          <PottedPlant x={1316} y={652} scale={1.05} seed={529} leaves={10} />
        </svg>
      </Layer>

      <Layer depth={0.75} className="scene-layer--sway">
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <g filter="url(#wet)" opacity="0.85">
            <LeafMass x={1210} y={-90} w={340} h={240} count={20} seed={531} scale={1.9} fill="#3d5438" dark="#2a3c27" origin="90% 0%" />
          </g>
          <g transform="translate(20 140)">
            <Vine from={[0, -60]} p1={[70, 60]} p2={[-20, 150]} to={[46, 250]} leaves={11} scale={0.8} seed={533} origin="0px -60px" />
          </g>
        </svg>
      </Layer>
    </>
  );
}
