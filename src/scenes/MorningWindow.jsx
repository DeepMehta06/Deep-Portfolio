import { Wall, WindowFrame, Laptop, Mug, BookStack, OpenNotebook, PaperSheet, House } from "./parts/objects.jsx";
import { PottedPlant, Vine, Bush, Cypress, Tree, Grass, Blossom } from "./parts/foliage.jsx";
import { SleepingCat } from "./parts/creatures.jsx";

const WIN = { x: 96, y: 108, w: 1248, h: 548 };

/**
 * The morning desk, drawn.
 *
 * This is the same composition as the hero video — window, valley, desk,
 * cat — in the page's own hand. It sits behind the video, which means it
 * is what shows while the clip is still arriving, and it is what shows
 * instead of the clip under reduced motion. The old poster frame was a
 * 1.5 MB PNG of a different scene entirely; this is about 1% of that and
 * actually matches.
 */
export default function MorningWindow() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false" aria-hidden="true">
      {/* the valley, seen through the glass */}
      <clipPath id="morning-view">
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} />
      </clipPath>
      <g clipPath="url(#morning-view)">
        <g filter="url(#far-deep)" opacity="0.8">
          <path
            d={`M${WIN.x - 20} ${WIN.y + 268} L ${WIN.x + 150} ${WIN.y + 118} L ${WIN.x + 300} ${WIN.y + 232}
                L ${WIN.x + 470} ${WIN.y + 96} L ${WIN.x + 660} ${WIN.y + 240} L ${WIN.x + 830} ${WIN.y + 128}
                L ${WIN.x + 1010} ${WIN.y + 252} L ${WIN.x + 1180} ${WIN.y + 112} L ${WIN.x + 1290} ${WIN.y + 248}
                L ${WIN.x + 1290} ${WIN.y + 480} L ${WIN.x - 20} ${WIN.y + 480} Z`}
            fill="url(#g-mountain)"
          />
          <path d={`M${WIN.x + 470} ${WIN.y + 96} L ${WIN.x + 520} ${WIN.y + 146} L ${WIN.x + 556} ${WIN.y + 122} L ${WIN.x + 600} ${WIN.y + 172} L ${WIN.x + 470} ${WIN.y + 172} Z`} fill="#fdf6e8" opacity="0.6" />
          <path d={`M${WIN.x + 1180} ${WIN.y + 112} L ${WIN.x + 1224} ${WIN.y + 158} L ${WIN.x + 1256} ${WIN.y + 136} L ${WIN.x + 1290} ${WIN.y + 180} L ${WIN.x + 1180} ${WIN.y + 180} Z`} fill="#fdf6e8" opacity="0.5" />
        </g>

        <g filter="url(#far)" opacity="0.94">
          <path
            d={`M${WIN.x - 20} ${WIN.y + 320} C ${WIN.x + 220} ${WIN.y + 274}, ${WIN.x + 440} ${WIN.y + 340}, ${WIN.x + 700} ${WIN.y + 304}
                C ${WIN.x + 950} ${WIN.y + 270}, ${WIN.x + 1140} ${WIN.y + 332}, ${WIN.x + 1290} ${WIN.y + 300}
                L ${WIN.x + 1290} ${WIN.y + 480} L ${WIN.x - 20} ${WIN.y + 480} Z`}
            fill="url(#g-hill-mid)"
          />
        </g>

        {/* the river */}
        <path
          d={`M${WIN.x - 20} ${WIN.y + 374} C ${WIN.x + 260} ${WIN.y + 350}, ${WIN.x + 420} ${WIN.y + 404}, ${WIN.x + 700} ${WIN.y + 382}
              C ${WIN.x + 960} ${WIN.y + 362}, ${WIN.x + 1120} ${WIN.y + 406}, ${WIN.x + 1290} ${WIN.y + 386}
              L ${WIN.x + 1290} ${WIN.y + 414} C ${WIN.x + 1120} ${WIN.y + 434}, ${WIN.x + 960} ${WIN.y + 390},
              ${WIN.x + 700} ${WIN.y + 410} C ${WIN.x + 420} ${WIN.y + 432}, ${WIN.x + 260} ${WIN.y + 378}, ${WIN.x - 20} ${WIN.y + 402} Z`}
          fill="var(--water)"
          opacity="0.55"
          filter="url(#wet-soft)"
        />

        {/* the hill town */}
        <g opacity="0.95">
          {[
            [170, 352, 58, 46], [246, 344, 46, 38], [312, 358, 64, 50], [404, 348, 50, 40],
            [484, 362, 58, 44], [690, 356, 54, 44], [760, 346, 46, 36], [828, 360, 62, 48],
            [1000, 350, 50, 42], [1072, 362, 58, 44], [1152, 352, 46, 38],
          ].map(([dx, dy, w, h], i) => (
            <House
              key={i}
              x={WIN.x + dx}
              y={WIN.y + dy + h}
              w={w}
              h={h}
              seed={1100 + i}
              windows={2}
              chimney={i % 4 === 0}
            />
          ))}
          {/* the bell tower that anchors the view */}
          <g transform={`translate(${WIN.x + 580} ${WIN.y + 398})`}>
            <rect x="-17" y="-128" width="34" height="128" fill="url(#g-plaster)" filter="url(#wet-soft)" />
            <rect x="-17" y="-128" width="10" height="128" fill="#000" opacity="0.08" />
            <path d="M-24 -128 L 0 -164 L 24 -128 Z" fill="url(#g-terracotta)" />
            <rect x="-8" y="-112" width="16" height="22" rx="8" fill="#5c6a74" />
            <rect x="-13" y="-62" width="26" height="4" fill="#c08f5c" opacity="0.7" />
          </g>
          {[230, 520, 760, 1040].map((dx, i) => (
            <Cypress key={dx} x={WIN.x + dx} y={WIN.y + 400} h={46 + (i % 2) * 12} w={13} />
          ))}
          <Tree x={WIN.x + 380} y={WIN.y + 406} scale={0.5} seed={1201} />
          <Tree x={WIN.x + 900} y={WIN.y + 402} scale={0.46} seed={1203} />
        </g>

        {/* near bank, just below the sill */}
        <path
          d={`M${WIN.x - 20} ${WIN.y + 430} C ${WIN.x + 300} ${WIN.y + 408}, ${WIN.x + 700} ${WIN.y + 444}, ${WIN.x + 1290} ${WIN.y + 418}
              L ${WIN.x + 1290} ${WIN.y + 480} L ${WIN.x - 20} ${WIN.y + 480} Z`}
          fill="url(#g-hill-near)"
          filter="url(#wet-soft)"
        />
        <Bush x={WIN.x + 120} y={WIN.y + 462} w={110} h={48} seed={1205} />
        <Bush x={WIN.x + 620} y={WIN.y + 456} w={96} h={44} seed={1207} />
        <Bush x={WIN.x + 1040} y={WIN.y + 460} w={104} h={46} seed={1209} />

        {/* morning haze banked in the valley */}
        <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="var(--light-warm)" opacity="0.2" />
        <rect x={WIN.x} y={WIN.y + WIN.h * 0.45} width={WIN.w} height={WIN.h * 0.55} fill="#fdf2dd" opacity="0.22" filter="url(#far-deep)" />
      </g>

      {/* the room, around the opening */}
      <Wall x={-600} y={-500} w={2700} h={1120} holes={[WIN]} />
      <WindowFrame {...WIN} cols={4} rows={2} frame={20} />

      {/* vines over the window head */}
      <g>
        <Vine from={[40, 60]} p1={[230, 176]} p2={[400, 36]} to={[600, 132]} leaves={16} scale={1.5} seed={1211} origin="40px 60px" />
        <Vine from={[1420, 48]} p1={[1230, 168]} p2={[1070, 26]} to={[880, 124]} leaves={14} scale={1.45} seed={1213} origin="1420px 48px" />
        <Blossom x={312} y={120} scale={2.3} />
        <Blossom x={520} y={88} scale={1.9} />
        <Blossom x={1140} y={112} scale={2.1} />
      </g>

      {/* the desk */}
      <rect x="-200" y="688" width="1900" height="26" rx="4" fill="url(#g-timber)" />
      <rect x="-200" y="688" width="1900" height="6" fill="#dba76f" opacity="0.65" />
      <rect x="-200" y="714" width="1900" height="12" fill="#000" opacity="0.16" />
      <rect x="-200" y="726" width="1900" height="220" fill="#9a7449" />
      <rect x="-200" y="726" width="1900" height="220" fill="url(#g-floorfade)" opacity="0.3" />
      {/* light pooling on the desktop */}
      <path d="M180 694 L 1180 694 L 1320 820 L 60 820 Z" fill="var(--light-warm)" opacity="0.2" filter="url(#far-deep)" />

      {/* what is on it */}
      <BookStack x={92} y={688} count={4} seed={1215} maxW={104} />
      <Mug x={300} y={666} scale={1.15} steam />
      <Laptop x={620} y={688} scale={1.25} seed={1217} id="morning" />
      <SleepingCat x={822} y={628} scale={1.2} />
      <OpenNotebook x={1016} y={688} scale={1.3} seed={1219} />
      <PaperSheet x={430} y={624} w={96} h={66} rot={-7} seed={1221} sketch />
      <PottedPlant x={1286} y={688} scale={1.5} seed={1223} leaves={13} />
      <PottedPlant x={196} y={660} scale={0.95} seed={1225} leaves={9} />
      <Grass x={1180} y={688} w={60} count={8} seed={1227} h={8} />
    </svg>
  );
}
