import { Layer } from "../world/Scene.jsx";
import {
  Wall,
  WindowFrame,
  Curtain,
  Shelf,
  BookRow,
  BookStack,
  Mug,
  DeskLamp,
  OpenNotebook,
  PaperSheet,
} from "./parts/objects.jsx";
import { HangingPlant, PottedPlant, Vine, LeafMass } from "./parts/foliage.jsx";
import { SleepingCat } from "./parts/creatures.jsx";

const WIN = { x: 138, y: 248, w: 330, h: 302 };

const SNAPSHOTS = [
  { sky: "#c9ddea", land: "#8fa87c", sun: "#f3c98f" },
  { sky: "#e9c49a", land: "#7c8f6e", sun: "#e8956a" },
  { sky: "#bcd3e4", land: "#6f8a63", sun: "#f6e0ad" },
  { sky: "#d9c8e0", land: "#86977b", sun: "#eaa884" },
  { sky: "#f0d5ac", land: "#6c8363", sun: "#e3794f" },
];

/* A pinned snapshot. The picture inside is a landscape, never a face —
   invented faces are the fastest way to break a hand-drawn world. */
function Polaroid({ x = 0, y = 0, rot = 0, seed = 1 }) {
  const s = SNAPSHOTS[(seed - 1) % SNAPSHOTS.length];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect width="74" height="84" rx="1.5" fill="#fbf4e6" />
      <rect x="5" y="5" width="64" height="58" fill={s.sky} />
      <circle cx="54" cy="19" r="7" fill={s.sun} opacity="0.85" />
      <path d={`M5 48 L 24 32 L 38 44 L 52 30 L 69 46 L 69 63 L 5 63 Z`} fill={s.land} />
      <rect x="5" y="5" width="64" height="58" fill="#fff" opacity="0.07" />
      <circle cx="37" cy="3" r="2.6" fill="var(--coral)" />
    </g>
  );
}

/* Everything that matters sits inside x 0–780 and y 210–900 of the viewBox.
   The art is sliced to cover, anchored bottom-left, so that safe zone
   survives both an ultrawide desktop and a phone. The wall is drawn far
   past the viewBox on every side so no crop can ever expose an edge. */
const PAR = "xMinYMax slice";

/**
 * The study — late morning.
 *
 * The window is a real hole in the wall: nothing is painted inside it, so
 * the page's single fixed sky shows through, and the light falling across
 * this room is the same light that was over the valley a screen ago.
 */
export default function StudyRoom() {
  return (
    <>
      <Layer depth={0.04}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/*
            The view through the glass: the same valley the morning scene
            looked out over, now seen from indoors and much further off.
            It is painted before the wall, so the wall's cut-out is what
            frames it — and the sky above it is the page's own fixed sky,
            not a second one painted here.
          */}
          <clipPath id="study-view">
            <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
          </clipPath>
          <g clipPath="url(#study-view)">
            <g filter="url(#far-deep)" opacity="0.85">
              <path
                d={`M${WIN.x - 10} ${WIN.y + 196} L ${WIN.x + 54} ${WIN.y + 132} L ${WIN.x + 118} ${WIN.y + 178}
                    L ${WIN.x + 186} ${WIN.y + 108} L ${WIN.x + 262} ${WIN.y + 184} L ${WIN.x + 340} ${WIN.y + 146}
                    L ${WIN.x + 340} ${WIN.y + 312} L ${WIN.x - 10} ${WIN.y + 312} Z`}
                fill="url(#g-hill-far-late-morning)"
              />
            </g>
            <g filter="url(#far)" opacity="0.92">
              <path
                d={`M${WIN.x - 10} ${WIN.y + 232} C ${WIN.x + 70} ${WIN.y + 196}, ${WIN.x + 150} ${WIN.y + 244}, ${WIN.x + 232} ${WIN.y + 214}
                    C ${WIN.x + 290} ${WIN.y + 194}, ${WIN.x + 320} ${WIN.y + 222}, ${WIN.x + 346} ${WIN.y + 210}
                    L ${WIN.x + 346} ${WIN.y + 312} L ${WIN.x - 10} ${WIN.y + 312} Z`}
                fill="url(#g-hill-mid)"
              />
              {/* a handful of rooftops, too far to be more than marks */}
              <g fill="#c98a6a" opacity="0.8">
                <path d={`M${WIN.x + 48} ${WIN.y + 240} l 9 -8 l 9 8 z`} />
                <path d={`M${WIN.x + 96} ${WIN.y + 250} l 8 -7 l 8 7 z`} />
                <path d={`M${WIN.x + 182} ${WIN.y + 236} l 10 -8 l 10 8 z`} />
                <path d={`M${WIN.x + 244} ${WIN.y + 246} l 8 -7 l 8 7 z`} />
              </g>
              <g fill="#efe3cd" opacity="0.7">
                <rect x={WIN.x + 50} y={WIN.y + 240} width="14" height="12" />
                <rect x={WIN.x + 98} y={WIN.y + 250} width="12" height="10" />
                <rect x={WIN.x + 184} y={WIN.y + 236} width="16" height="14" />
                <rect x={WIN.x + 246} y={WIN.y + 246} width="12" height="10" />
              </g>
            </g>
            <path
              d={`M${WIN.x - 10} ${WIN.y + 268} C ${WIN.x + 90} ${WIN.y + 252}, ${WIN.x + 210} ${WIN.y + 286}, ${WIN.x + 346} ${WIN.y + 266}
                  L ${WIN.x + 346} ${WIN.y + 312} L ${WIN.x - 10} ${WIN.y + 312} Z`}
              fill="url(#g-hill-near)"
              filter="url(#wet-soft)"
            />
            {/* haze banked against the glass */}
            <rect
              x={WIN.x}
              y={WIN.y}
              width={WIN.w}
              height={WIN.h}
              fill="var(--light-warm)"
              opacity="0.2"
            />
          </g>

          <Wall x={-600} y={-500} w={2700} h={1260} holes={[WIN]} />
          <rect x="-600" y="-500" width="2700" height="1260" fill="url(#g-sunshaft-late-morning)" opacity="0.26" />

          {/* the pool of light the window throws onto the wall */}
          <path
            d={`M${WIN.x + WIN.w} ${WIN.y} L 1160 ${WIN.y + 48} L 1240 ${WIN.y + 372} L ${WIN.x + WIN.w} ${WIN.y + WIN.h} Z`}
            fill="var(--light-warm)"
            opacity="0.16"
            filter="url(#far-deep)"
          />

          {/* floor */}
          <rect x="-600" y="760" width="2700" height="640" fill="var(--timber-deep)" />
          <rect x="-600" y="760" width="2700" height="6" fill="#d8a16c" opacity="0.5" />
          <g opacity="0.28">
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x={i * 190 - 240} y="766" width="3" height="200" fill="#4a3320" />
            ))}
          </g>
          <path d="M620 766 L 1250 766 L 1360 900 L 700 900 Z" fill="var(--light-warm)" opacity="0.14" />
          <rect x="-600" y="760" width="2700" height="200" fill="url(#g-floorfade-late-morning)" opacity="0.45" />

          <WindowFrame {...WIN} cols={2} rows={3} frame={14} />
          <Curtain x={96} y={222} w={58} h={360} delay={0.4} />
          <Curtain x={514} y={222} w={54} h={338} flip delay={2.1} />
        </svg>
      </Layer>

      <Layer depth={0.14}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/* bookshelf */}
          <rect x="548" y="300" width="196" height="352" fill="#000" opacity="0.08" />
          <Shelf x={540} y={416} w={212} brackets={false} />
          <Shelf x={540} y={530} w={212} brackets={false} />
          <Shelf x={540} y={644} w={212} />
          <BookRow x={556} y={416} w={124} seed={71} h={42} />
          <BookStack x={690} y={416} count={3} seed={77} maxW={46} />
          <BookRow x={556} y={530} w={92} seed={83} h={38} />
          <PottedPlant x={698} y={530} scale={0.78} seed={89} leaves={8} />
          <BookRow x={556} y={644} w={148} seed={97} h={46} />

          {/* framed sketch above the shelf */}
          <g transform="translate(556 212)">
            <rect width="122" height="90" rx="2" fill="url(#g-timber)" />
            <rect x="7" y="7" width="108" height="76" fill="#f6ecd9" />
            <g stroke="var(--ink-soft)" strokeWidth="1.1" fill="none" opacity="0.45">
              <path d="M16 64 L 38 38 L 54 52 L 74 26 L 100 60" />
              <circle cx="86" cy="22" r="6" />
            </g>
            <rect x="7" y="7" width="108" height="76" fill="#fff" opacity="0.08" />
          </g>

          <HangingPlant x={852} y={176} scale={1.2} seed={103} trail={92} />

          {/*
            Snapshots pinned straight onto the plaster rather than onto a
            dark board. The content column scrolls across this part of the
            wall, and ink on paper over pale plaster stays readable the
            whole way; a cork board would not.
          */}
          <g transform="translate(1004 150)" opacity="0.6">
            <Polaroid x={18} y={22} rot={-5} seed={1} />
            <Polaroid x={124} y={8} rot={3} seed={2} />
            <Polaroid x={232} y={30} rot={-2} seed={3} />
            <Polaroid x={66} y={132} rot={2} seed={4} />
            <Polaroid x={192} y={144} rot={-4} seed={5} />
            {/* a length of twine the snapshots hang from */}
            <path
              d="M-14 14 C 110 44, 236 2, 352 30"
              fill="none"
              stroke="var(--timber-deep)"
              strokeWidth="1.4"
              opacity="0.45"
            />
          </g>

          <g transform="translate(1398 150)">
            <Vine from={[0, -40]} p1={[-50, 70]} p2={[34, 150]} to={[-26, 250]} leaves={12} scale={0.8} seed={151} origin="0px -40px" />
          </g>
        </svg>
      </Layer>

      <Layer depth={0.34}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/* on the windowsill */}
          <PottedPlant x={206} y={566} scale={1} seed={107} leaves={11} />
          <g transform="translate(368 566)">
            <Vine from={[0, 0]} p1={[-26, 42]} p2={[18, 66]} to={[-14, 98]} leaves={7} scale={0.6} seed={109} origin="0px 0px" />
          </g>

          {/* desk */}
          <rect x="-200" y="672" width="990" height="20" rx="3" fill="url(#g-timber)" />
          <rect x="-200" y="672" width="990" height="5" fill="#dba76f" opacity="0.6" />
          <rect x="-200" y="692" width="990" height="9" fill="#000" opacity="0.14" />
          <rect x="92" y="701" width="16" height="140" fill="url(#g-timber-dark)" />
          <rect x="648" y="701" width="16" height="140" fill="url(#g-timber-dark)" />

          <DeskLamp x={92} y={672} scale={1.05} on flicker={false} />
          <OpenNotebook x={318} y={672} scale={1.02} seed={113} />
          <PaperSheet x={420} y={618} w={76} h={54} rot={-6} seed={127} sketch />
          <Mug x={258} y={652} scale={0.9} steam />
          <SleepingCat x={494} y={626} scale={0.9} />
          <BookStack x={-16} y={672} count={3} seed={131} maxW={68} />
        </svg>
      </Layer>

      <Layer depth={0.78} className="scene-layer--sway">
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <g filter="url(#wet)" opacity="0.88">
            <LeafMass
              x={-130}
              y={-60}
              w={330}
              h={230}
              count={20}
              seed={137}
              scale={1.9}
              fill="#44603e"
              dark="#2f452c"
              origin="10% 0%"
            />
          </g>
        </svg>
      </Layer>
    </>
  );
}
