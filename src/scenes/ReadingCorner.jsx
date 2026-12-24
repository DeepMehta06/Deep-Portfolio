import { Layer } from "../world/Scene.jsx";
import { Wall, WindowFrame, Shelf, BookRow, BookStack, DeskLamp, OpenNotebook, Mug } from "./parts/objects.jsx";
import { HangingPlant, PottedPlant, Vine, LeafMass } from "./parts/foliage.jsx";

const WIN = { x: 1096, y: 206, w: 262, h: 236 };
const PAR = "xMidYMax slice";

/** A deep armchair, the kind you do not get out of quickly. */
function Armchair({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="4" rx="118" ry="12" fill="#000" opacity="0.26" />
      {/* back */}
      <path
        d="M-96 -16 C -104 -150, -78 -196, 0 -196 C 78 -196, 104 -150, 96 -16 Z"
        fill="#8a6a74"
        filter="url(#wet-soft)"
      />
      <path d="M-70 -30 C -76 -148, -56 -178, 0 -178 C 56 -178, 76 -148, 70 -30 Z" fill="#9d7b85" />
      {/* arms */}
      <path d="M-128 -14 C -140 -96, -118 -112, -96 -108 L -92 -14 Z" fill="#7d5e68" filter="url(#wet-soft)" />
      <path d="M128 -14 C 140 -96, 118 -112, 96 -108 L 92 -14 Z" fill="#8a6a74" filter="url(#wet-soft)" />
      {/* seat */}
      <path d="M-120 -14 L 120 -14 C 128 10, 110 22, 0 22 C -110 22, -128 10, -120 -14 Z" fill="#a8848d" filter="url(#wet-soft)" />
      <path d="M-104 -14 L 104 -14 C 108 2, 92 10, 0 10 C -92 10, -108 2, -104 -14 Z" fill="#b8939b" />
      {/* cushion */}
      <g transform="translate(-34 -84) rotate(-10)">
        <rect x="-34" y="-34" width="68" height="68" rx="10" fill="#d9a87e" filter="url(#wet-soft)" />
        <rect x="-26" y="-26" width="52" height="52" rx="8" fill="none" stroke="#c08f5c" strokeWidth="2" opacity="0.6" />
      </g>
      {/* a blanket over one arm */}
      <path d="M96 -102 C 130 -92, 136 -40, 120 -6 C 112 10, 96 8, 94 -8 Z" fill="#9aa88f" filter="url(#wet-soft)" />
      <g stroke="#86947c" strokeWidth="2" opacity="0.6" fill="none">
        <path d="M102 -92 C 126 -78, 126 -38, 112 -10" />
        <path d="M110 -88 C 132 -72, 130 -38, 118 -14" />
      </g>
      {/* feet */}
      <rect x="-104" y="18" width="16" height="18" rx="4" fill="var(--timber-dark)" />
      <rect x="88" y="18" width="16" height="18" rx="4" fill="var(--timber-dark)" />
    </g>
  );
}

/**
 * The reading corner — dusk.
 *
 * The last of the daylight is in the window on the right; everything else
 * in the room is lit by one lamp. The middle of the room is left clear
 * because that is where the shelf of writing goes.
 */
export default function ReadingCorner() {
  return (
    <>
      <Layer depth={0.04}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <clipPath id="corner-view">
            <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
          </clipPath>
          <g clipPath="url(#corner-view)">
            <g filter="url(#far-deep)" opacity="0.85">
              <path
                d={`M${WIN.x - 10} ${WIN.y + 168} L ${WIN.x + 64} ${WIN.y + 118} L ${WIN.x + 132} ${WIN.y + 162}
                    L ${WIN.x + 204} ${WIN.y + 104} L ${WIN.x + 280} ${WIN.y + 158} L ${WIN.x + 280} ${WIN.y + 250}
                    L ${WIN.x - 10} ${WIN.y + 250} Z`}
                fill="#4e5570"
              />
            </g>
            <g opacity="0.9">
              {[26, 78, 140, 196].map((dx, i) => (
                <g key={dx}>
                  <rect x={WIN.x + dx} y={WIN.y + 176 + (i % 2) * 8} width={30 + (i % 3) * 6} height={60} fill="#3f4660" />
                  <rect x={WIN.x + dx + 6} y={WIN.y + 186 + (i % 2) * 8} width="8" height="9" fill="#ffcf8a" opacity="0.9" />
                  <rect x={WIN.x + dx + 18} y={WIN.y + 200 + (i % 2) * 8} width="8" height="9" fill="#ffcf8a" opacity="0.7" />
                </g>
              ))}
            </g>
            <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#6b6480" opacity="0.26" />
          </g>

          <Wall x={-600} y={-500} w={2700} h={1230} holes={[WIN]} fill="#d6c3a6" />
          <rect x="-600" y="708" width="2700" height="420" fill="#5f4a33" />
          <rect x="-600" y="708" width="2700" height="6" fill="#a97f52" opacity="0.5" />
          <rect x="-600" y="708" width="2700" height="240" fill="url(#g-floorfade-dusk)" opacity="0.22" />

          {/* a rug under the chair */}
          <g transform="translate(1092 790)">
            <ellipse rx="230" ry="52" fill="#8a6a74" opacity="0.55" filter="url(#wet-soft)" />
            <ellipse rx="196" ry="40" fill="none" stroke="#b8939b" strokeWidth="4" opacity="0.4" />
            <ellipse rx="150" ry="28" fill="none" stroke="#d9a87e" strokeWidth="3" opacity="0.35" />
          </g>

          <WindowFrame {...WIN} cols={2} rows={2} frame={13} />
        </svg>
      </Layer>

      {/* the shelf wall */}
      <Layer depth={0.14}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <rect x="44" y="196" width="384" height="508" fill="#000" opacity="0.08" />
          {[280, 384, 488, 592, 696].map((y, row) => (
            <g key={y}>
              <Shelf x={36} y={y} w={400} brackets={row === 4} />
              <BookRow x={52} y={y} w={row % 2 ? 196 : 250} seed={601 + row * 7} h={row === 0 ? 40 : 46} />
              {row % 2 === 0 ? (
                <BookStack x={row === 0 ? 318 : 318} y={y} count={3} seed={631 + row} maxW={54} />
              ) : (
                <PottedPlant x={300} y={y} scale={0.78} seed={641 + row} leaves={8} />
              )}
              {row === 1 && <BookStack x={360} y={y} count={2} seed={651} maxW={48} />}
            </g>
          ))}
          <rect x="30" y="192" width="412" height="12" rx="3" fill="url(#g-timber)" />
          <HangingPlant x={498} y={204} scale={1.15} seed={661} trail={110} />
        </svg>
      </Layer>

      {/* the corner itself */}
      <Layer depth={0.3}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <Armchair x={1128} y={768} scale={1.02} />

          {/* side table, lamp, the book being read */}
          <g>
            <ellipse cx="920" cy="772" rx="78" ry="12" fill="#000" opacity="0.26" />
            <rect x="846" y="624" width="150" height="14" rx="3" fill="url(#g-timber)" />
            <rect x="846" y="624" width="150" height="4" fill="#dba76f" opacity="0.55" />
            <rect x="862" y="638" width="12" height="130" fill="url(#g-timber-dark)" />
            <rect x="968" y="638" width="12" height="130" fill="url(#g-timber-dark)" />
            <rect x="856" y="700" width="134" height="10" rx="2" fill="var(--timber-deep)" opacity="0.8" />
            <BookStack x={864} y={700} count={2} seed={671} maxW={54} />
          </g>
          <DeskLamp x={944} y={624} scale={1.25} on flicker />
          <OpenNotebook x={898} y={624} scale={0.78} seed={681} />
          <Mug x={1310} y={716} scale={0.86} steam body="#9aa88f" />
          <PottedPlant x={620} y={708} scale={1.35} seed={691} leaves={12} />
          <g transform="translate(1398 440)">
            <Vine from={[0, -40]} p1={[-70, 70]} p2={[20, 150]} to={[-40, 246]} leaves={11} scale={0.8} seed={701} origin="0px -40px" />
          </g>
        </svg>
      </Layer>

      <Layer depth={0.76} className="scene-layer--sway">
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <g filter="url(#wet)" opacity="0.9">
            <LeafMass x={-130} y={-70} w={320} h={230} count={18} seed={711} scale={1.9} fill="#36492f" dark="#253221" origin="10% 0%" />
            <LeafMass x={1230} y={-96} w={320} h={230} count={18} seed={721} scale={1.9} fill="#36492f" dark="#253221" origin="90% 0%" />
          </g>
        </svg>
      </Layer>
    </>
  );
}
