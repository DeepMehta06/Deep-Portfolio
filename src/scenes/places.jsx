import { Bush, Cypress, Grass, PottedPlant } from "./parts/foliage.jsx";
import { Lantern } from "./parts/objects.jsx";
import { BridgeCrossing, DrawingOffice, TwinMills } from "./featuredPlaces.jsx";

/*
  One building per project. These are drawn once and used at two sizes: small
  in the village panorama, large beside each project's own entry. Same
  building both times, so the map and the write-up are obviously the same
  place.

  Nothing here carries lettering — names, claims and figures are all real
  HTML next to the drawing.
*/

/** Pixie — a reading room: documents, retrieval, a lamp left on. */
export function LibraryBuilding({ active = false }) {
  return (
    <g className={`place ${active ? "is-active" : ""}`}>
      <g className="place__body">
        <ellipse cx="110" cy="236" rx="104" ry="12" fill="#6b5236" opacity="0.26" />

        {/* back wing */}
        <rect x="18" y="118" width="58" height="118" fill="#e4d3b4" filter="url(#wet-soft)" />
        <path d="M10 118 L 47 88 L 84 118 Z" fill="#b5664a" filter="url(#wet-soft)" />

        {/* main hall */}
        <rect x="68" y="72" width="118" height="164" fill="url(#g-plaster)" filter="url(#wet-soft)" />
        <rect x="68" y="72" width="30" height="164" fill="#000" opacity="0.07" />
        <path d="M58 72 L 127 30 L 196 72 Z" fill="url(#g-terracotta)" filter="url(#wet-soft)" />
        <path d="M58 72 L 127 30 L 127 72 Z" fill="#fff" opacity="0.12" />
        <rect x="118" y="20" width="16" height="22" fill="#b98a6a" />

        {/* tall arched windows, shelves behind the glass */}
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${84 + i * 54} 100)`}>
            <path d="M0 22 A 20 20 0 0 1 40 22 L 40 94 L 0 94 Z" fill="#43566a" />
            <path
              d="M0 22 A 20 20 0 0 1 40 22 L 40 94 L 0 94 Z"
              fill="var(--lamp)"
              className="place__glow-fill"
            />
            {/* shelf runs and the gaps where volumes are out */}
            <g fill="#6b4f33" opacity="0.72">
              <rect x="4" y="34" width="32" height="3" />
              <rect x="4" y="56" width="32" height="3" />
              <rect x="4" y="78" width="32" height="3" />
            </g>
            <g opacity="0.88">
              {[0, 1, 2].map((r) =>
                [0, 1, 2, 3, 4, 5].map((c) =>
                  (r * 6 + c) % 7 === 3 ? null : (
                    <rect
                      key={`${r}${c}`}
                      x={5 + c * 5.3}
                      y={34 - 16 + r * 22}
                      width="4"
                      height="16"
                      fill={["#8a6a52", "#6f8a7b", "#9a5f4a", "#5f7389", "#a8824f", "#7b5f7a"][(r * 6 + c) % 6]}
                    />
                  )
                )
              )}
            </g>
            <path d="M0 22 A 20 20 0 0 1 40 22 L 40 94 L 0 94 Z" fill="none" stroke="url(#g-timber)" strokeWidth="5" />
            <rect x="18" y="12" width="4" height="82" fill="url(#g-timber)" />
          </g>
        ))}

        {/* door, with a lamp above it left burning */}
        <rect x="112" y="186" width="30" height="50" rx="2" fill="url(#g-timber-dark)" />
        <circle cx="136" cy="212" r="2.4" fill="#e8c27a" />
        <Lantern x={160} y={176} scale={0.82} lit hang={18} delay={0.6} />

        {/* pages caught in the air on the way out of the door */}
        <g className="place__pages" opacity="0.9">
          {[
            { x: 196, y: 150, r: -14 },
            { x: 214, y: 118, r: 10 },
            { x: 232, y: 86, r: -6 },
          ].map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
              <g style={{ animation: `page-drift ${7 + i * 2}s ease-in-out ${i * 1.6}s infinite` }}>
                <rect width="18" height="23" rx="1" fill="#fdf7e9" stroke="#d9c7a4" strokeWidth="0.7" />
                <g fill="var(--ink-soft)" opacity="0.4">
                  <rect x="3" y="5" width="12" height="1.6" />
                  <rect x="3" y="9" width="9" height="1.6" />
                  <rect x="3" y="13" width="11" height="1.6" />
                </g>
              </g>
            </g>
          ))}
        </g>
      </g>

      {/* the knowledge graph, strung between the windows like bunting */}
      <g className="place__detail" opacity="0.85">
        <g stroke="var(--coral-deep)" strokeWidth="1.2" fill="none" opacity="0.65">
          <path d="M96 88 L 128 76 L 160 88 M128 76 L 128 60 M96 88 L 128 60" />
        </g>
        {[[96, 88], [128, 76], [160, 88], [128, 60]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3.2" fill={i === 3 ? "var(--coral)" : "var(--sage)"} stroke="#fdf6e6" strokeWidth="1" />
        ))}
      </g>

      <Bush x={-6} y={236} w={76} h={42} seed={301} />
      <PottedPlant x={200} y={236} scale={0.9} seed={303} />
      <Grass x={56} y={238} w={160} count={22} seed={305} h={11} />
    </g>
  );
}

/** Aarogya Sampark — a village health post that works with or without a signal. */
export function ClinicBuilding({ active = false }) {
  return (
    <g className={`place ${active ? "is-active" : ""}`}>
      <g className="place__body">
        <ellipse cx="124" cy="236" rx="116" ry="12" fill="#6b5236" opacity="0.26" />

        <rect x="34" y="124" width="178" height="112" fill="url(#g-plaster)" filter="url(#wet-soft)" />
        <rect x="34" y="124" width="40" height="112" fill="#000" opacity="0.07" />
        <path d="M22 124 L 123 74 L 224 124 Z" fill="#9aa88f" filter="url(#wet-soft)" />
        <path d="M22 124 L 123 74 L 123 124 Z" fill="#fff" opacity="0.12" />

        {/* a striped awning over the open counter */}
        <g transform="translate(60 136)">
          <path d="M0 0 L 128 0 L 140 30 L -12 30 Z" fill="#d9ab7e" filter="url(#wet-soft)" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${i * 22} 0 L ${i * 22 + 11} 0 L ${i * 22 + 17} 30 L ${i * 22 + 5} 30 Z`} fill="#c7705a" opacity="0.85" />
          ))}
          <path d="M-12 30 L 140 30 L 140 35 L -12 35 Z" fill="var(--timber-deep)" />
        </g>

        {/* counter, with a tablet on a stand and a stool */}
        <rect x="52" y="196" width="144" height="12" rx="2" fill="url(#g-timber)" />
        <rect x="52" y="208" width="144" height="5" fill="#000" opacity="0.15" />
        <g transform="translate(96 174)">
          <rect x="-14" y="-2" width="28" height="4" rx="2" fill="#8d959b" />
          <rect x="-2" y="-16" width="4" height="16" fill="#8d959b" />
          <g transform="rotate(-8)">
            <rect x="-17" y="-38" width="34" height="24" rx="2.5" fill="#39434c" />
            <rect x="-14.5" y="-35.5" width="29" height="19" rx="1.5" fill="#5e8a94" className="place__screen" />
            <rect x="-11" y="-32" width="15" height="2.6" rx="1.3" fill="#d9ecef" opacity="0.9" />
            <rect x="-11" y="-27" width="22" height="2" rx="1" fill="#d9ecef" opacity="0.6" />
            <rect x="-11" y="-23" width="18" height="2" rx="1" fill="#d9ecef" opacity="0.45" />
          </g>
        </g>

        {/* the signal that may or may not be there */}
        <g className="place__signal" transform="translate(166 158)" opacity="0.8">
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M-${7 + i * 7} 0 A ${7 + i * 7} ${7 + i * 7} 0 0 1 ${7 + i * 7} 0`}
              fill="none"
              stroke="var(--sage)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity={0.85 - i * 0.22}
              style={{ animation: `signal-pulse 3.4s ease-in-out ${i * 0.4}s infinite` }}
            />
          ))}
          <circle cy="2" r="2.4" fill="var(--sage)" />
        </g>

        <rect x="34" y="124" width="178" height="112" fill="none" stroke="#c9b495" strokeWidth="1.5" opacity="0.5" />
        <g>
          <rect x="52" y="146" width="26" height="30" rx="1.5" fill="#43566a" />
          <rect x="52" y="146" width="26" height="30" rx="1.5" fill="var(--lamp)" className="place__glow-fill" />
          <rect x="52" y="146" width="26" height="30" rx="1.5" fill="none" stroke="url(#g-timber)" strokeWidth="3" />
          <rect x="63.8" y="146" width="2.4" height="30" fill="url(#g-timber)" />
        </g>

        <Lantern x={212} y={150} scale={0.8} lit hang={16} delay={1.4} />
      </g>

      {/* bench under the awning */}
      <g transform="translate(224 214)">
        <rect width="44" height="5" rx="2" fill="url(#g-timber)" />
        <rect x="4" y="5" width="4" height="16" fill="var(--timber-deep)" />
        <rect x="36" y="5" width="4" height="16" fill="var(--timber-deep)" />
      </g>

      <Bush x={214} y={236} w={62} h={38} seed={311} />
      <PottedPlant x={30} y={236} scale={0.85} seed={313} />
      <Grass x={70} y={238} w={140} count={20} seed={315} h={10} />
    </g>
  );
}

/** KrushiUnnati — a farm whose yield and whose price are both decided on-site. */
export function FarmBuilding({ active = false }) {
  return (
    <g className={`place ${active ? "is-active" : ""}`}>
      <g className="place__body">
        <ellipse cx="128" cy="236" rx="124" ry="12" fill="#6b5236" opacity="0.26" />

        {/* fields running back from the house */}
        <g filter="url(#wet-soft)">
          <path d="M-6 236 L 36 190 L 262 190 L 286 236 Z" fill="#b89b5e" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M${26 + i * 42} 190 L ${8 + i * 50} 236`}
              stroke="#8d7540"
              strokeWidth="2.4"
              opacity="0.5"
            />
          ))}
          <path d="M-6 236 L 36 190 L 150 190 L 134 236 Z" fill="#9fae63" opacity="0.65" />
        </g>
        {/* standing crop */}
        <g opacity="0.9">
          {Array.from({ length: 26 }, (_, i) => {
            const x = 10 + (i % 13) * 20 + (i > 12 ? 9 : 0);
            const y = 198 + Math.floor(i / 13) * 17;
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g className="anim-sway-soft" style={{ transformOrigin: "0px 0px" }}>
                  <path d="M0 0 L 0 -13" stroke="#7f8f4e" strokeWidth="1.5" strokeLinecap="round" />
                  <ellipse cy="-15" rx="2.4" ry="4.4" fill="#d9b35e" />
                </g>
              </g>
            );
          })}
        </g>

        {/* farmhouse */}
        <rect x="56" y="124" width="112" height="70" fill="url(#g-plaster)" filter="url(#wet-soft)" />
        <rect x="56" y="124" width="28" height="70" fill="#000" opacity="0.07" />
        <path d="M44 124 L 112 82 L 180 124 Z" fill="#b5664a" filter="url(#wet-soft)" />
        <path d="M44 124 L 112 82 L 112 124 Z" fill="#fff" opacity="0.12" />
        <rect x="140" y="76" width="13" height="20" fill="#b98a6a" />
        <g opacity="0.4">
          {[0, 1].map((i) => (
            <ellipse key={i} cx="146" cy="72" rx="6" ry="5" fill="#fff" style={{ animation: `smoke-curl ${8 + i * 2.5}s ease-out ${i * 3.4}s infinite` }} />
          ))}
        </g>
        <g>
          <rect x="72" y="142" width="26" height="26" rx="1.5" fill="#43566a" />
          <rect x="72" y="142" width="26" height="26" rx="1.5" fill="var(--lamp)" className="place__glow-fill" />
          <rect x="72" y="142" width="26" height="26" rx="1.5" fill="none" stroke="url(#g-timber)" strokeWidth="3" />
          <rect x="83.8" y="142" width="2.4" height="26" fill="url(#g-timber)" />
        </g>
        <rect x="120" y="150" width="26" height="44" rx="1.5" fill="url(#g-timber-dark)" />

        {/* silo */}
        <g transform="translate(192 124)">
          <rect width="40" height="70" rx="3" fill="#cfbfa4" filter="url(#wet-soft)" />
          <rect width="12" height="70" fill="#000" opacity="0.08" />
          <path d="M-5 0 A 25 20 0 0 1 45 0 Z" fill="#8f9a86" />
          {[0, 1, 2].map((i) => (
            <rect key={i} y={16 + i * 18} width="40" height="2" fill="#b0a089" opacity="0.7" />
          ))}
        </g>

        {/* the market stall, where the price is actually set */}
        <g transform="translate(10 180)">
          <rect x="-4" y="26" width="56" height="7" rx="2" fill="url(#g-timber)" />
          <rect x="2" y="33" width="4" height="22" fill="var(--timber-deep)" />
          <rect x="42" y="33" width="4" height="22" fill="var(--timber-deep)" />
          <path d="M-8 26 L 52 26 L 46 10 L -2 10 Z" fill="#c7705a" filter="url(#wet-soft)" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${-2 + i * 16} 10 L ${4 + i * 16} 10 L ${10 + i * 16} 26 L ${2 + i * 16} 26 Z`} fill="#edd7b2" opacity="0.75" />
          ))}
          <g>
            <circle cx="12" cy="21" r="4" fill="#d98a4e" />
            <circle cx="22" cy="22" r="3.6" fill="#b55c45" />
            <circle cx="32" cy="21" r="4.2" fill="#8fa85f" />
          </g>
        </g>
      </g>

      {/* yield read off the field itself */}
      <g className="place__detail" transform="translate(206 206)" opacity="0.9">
        <rect x="-4" y="-34" width="50" height="34" rx="2" fill="#fdf7e9" opacity="0.92" />
        <rect x="-4" y="-34" width="50" height="34" rx="2" fill="none" stroke="#d9c7a4" strokeWidth="0.8" />
        {[14, 22, 18, 27].map((h, i) => (
          <rect key={i} x={1 + i * 11} y={-4 - h} width="7" height={h} rx="1" fill={i === 3 ? "var(--coral)" : "var(--sage)"} />
        ))}
        <path d="M-2 -6 H 44" stroke="var(--ink-soft)" strokeWidth="0.8" opacity="0.5" />
      </g>

      <Cypress x={252} y={194} h={56} w={16} />
      <Bush x={236} y={236} w={56} h={34} seed={321} />
      <Grass x={30} y={238} w={200} count={26} seed={323} h={10} />
    </g>
  );
}

export const PLACES = {
  archlens: DrawingOffice,
  causaltwin: TwinMills,
  signbridge: BridgeCrossing,
  pixie: LibraryBuilding,
  "aarogya-sampark": ClinicBuilding,
  krushiunnati: FarmBuilding,
};
