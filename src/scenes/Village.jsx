import { Layer } from "../world/Scene.jsx";
import { Bush, Cypress, Grass, Tree, Blossom } from "./parts/foliage.jsx";
import { House, Lantern } from "./parts/objects.jsx";
import { BirdFlight } from "./parts/creatures.jsx";
import { BridgeCrossing, DrawingOffice, TwinMills } from "./featuredPlaces.jsx";
import useReducedMotion from "../hooks/useReducedMotion.js";

const PAR = "xMidYMax slice";

/* Where each project's building stands in the panorama. */
export const PLOTS = [
  { id: "archlens", x: 92, y: 438, scale: 1.1, depth: 0.25, Building: DrawingOffice },
  { id: "causaltwin", x: 560, y: 450, scale: 1.08, depth: 0.3, Building: TwinMills },
  { id: "signbridge", x: 1030, y: 440, scale: 1.1, depth: 0.27, Building: BridgeCrossing },
];

/**
 * The village — golden hour.
 *
 * Three working buildings, one per project, standing in the same valley the
 * morning window looked out onto. `active` is the project the reader is
 * currently on; its building keeps its lamps lit while the others dim.
 */
export default function Village({ active = null, onSelect }) {
  const reduced = useReducedMotion();

  return (
    <>
      {/* far mountains */}
      <Layer depth={0.03}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <g filter="url(#far-deep)" opacity="0.72">
            <path
              d="M-120 470 L 90 300 L 250 410 L 420 248 L 610 404 L 760 306 L 940 428 L 1120 290 L 1300 418 L 1500 318 L 1620 470 L 1620 760 L -120 760 Z"
              fill="url(#g-mountain-golden)"
            />
            <path d="M420 248 L 470 292 L 500 272 L 540 318 L 420 318 Z" fill="#fdf6e8" opacity="0.5" />
            <path d="M1120 290 L 1162 330 L 1190 312 L 1224 352 L 1120 352 Z" fill="#fdf6e8" opacity="0.45" />
          </g>
        </svg>
      </Layer>

      {/* rolling hills, the river, the far hamlet */}
      <Layer depth={0.1}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <g filter="url(#far)" opacity="0.95">
            <path
              d="M-120 520 C 140 452, 330 548, 560 494 C 760 448, 940 540, 1140 492 C 1320 450, 1480 520, 1620 486 L 1620 780 L -120 780 Z"
              fill="url(#g-field-mid)"
            />
          </g>
          {/* river catching the low sun */}
          <path
            d="M-40 548 C 180 520, 300 592, 520 566 C 700 544, 840 598, 1040 572 C 1240 546, 1400 588, 1560 566 L 1560 600 C 1380 622, 1220 580, 1040 606 C 840 634, 700 578, 520 600 C 300 626, 180 554, -40 582 Z"
            fill="var(--water)"
            opacity="0.5"
            filter="url(#wet-soft)"
          />
          <path
            d="M120 566 C 300 546, 420 602, 620 582"
            fill="none"
            stroke="#fdf3dd"
            strokeWidth="3"
            opacity="0.45"
            style={reduced ? undefined : { animation: "water-shimmer 9s ease-in-out infinite" }}
          />

          {/* a hamlet too far off to visit */}
          <g opacity="0.62" filter="url(#far)">
            <House x={246} y={520} w={44} h={34} seed={401} windows={2} lit />
            <House x={304} y={524} w={36} h={28} seed={403} windows={1} lit chimney />
            <House x={1248} y={512} w={48} h={36} seed={405} windows={2} lit />
            <House x={1312} y={518} w={38} h={30} seed={407} windows={1} lit />
            <Cypress x={290} y={520} h={38} w={11} />
            <Cypress x={1300} y={512} h={42} w={12} />
          </g>

          <g opacity="0.8">
            <Tree x={760} y={534} scale={0.5} seed={409} />
            <Tree x={880} y={540} scale={0.42} seed={411} />
            <Cypress x={700} y={536} h={54} w={15} />
          </g>
        </svg>
      </Layer>

      {/* the three plots */}
      <Layer depth={0.24}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/* the ground the village stands on */}
          <path
            d="M-120 612 C 180 580, 420 620, 720 600 C 1000 582, 1280 616, 1620 592 L 1620 920 L -120 920 Z"
            fill="url(#g-field)"
            filter="url(#wet-soft)"
          />
          {/* the path linking the three */}
          <path
            d="M-80 766 C 220 724, 380 700, 600 692 C 820 684, 1000 700, 1260 672 C 1400 656, 1520 658, 1620 648"
            fill="none"
            stroke="#d6bd91"
            strokeWidth="26"
            strokeLinecap="round"
            opacity="0.85"
            filter="url(#wet-soft)"
          />
          <path
            d="M-80 766 C 220 724, 380 700, 600 692 C 820 684, 1000 700, 1260 672 C 1400 656, 1520 658, 1620 648"
            fill="none"
            stroke="#ead6ae"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.7"
          />

        </svg>
      </Layer>

      {/* each building on its own plane, so it can rise into place alone */}
      {PLOTS.map(({ id, x, y, scale, depth, Building }) => (
        <Layer key={id} depth={depth}>
          <div className="plot-rise">
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio={PAR}
              focusable="false"
              className={`plot ${active && active !== id ? "is-dim" : ""}`}
            >
              <g
                transform={`translate(${x} ${y}) scale(${scale})`}
                onClick={onSelect ? () => onSelect(id) : undefined}
                style={onSelect ? { pointerEvents: "auto", cursor: "pointer" } : undefined}
              >
                <Building active={active === id} />
              </g>
            </svg>
          </div>
        </Layer>
      ))}

      <Layer depth={0.34}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/* lanterns along the path */}
          {[404, 912, 1396].map((x, i) => (
            <Lantern key={x} x={x + 13} y={657} scale={1} lit hang={20} delay={i * 0.9} />
          ))}
          {[404, 912, 1396].map((x) => (
            <path key={`p${x}`} d={`M${x} 696 V636 H${x + 14}`} fill="none" stroke="var(--timber-dark)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          ))}

          <Bush x={440} y={712} w={92} h={46} seed={421} />
          <Bush x={1330} y={702} w={78} h={42} seed={423} />
          <Tree x={966} y={704} scale={0.72} seed={425} />
          <Grass x={120} y={716} w={260} count={34} seed={427} h={13} />
          <Grass x={640} y={708} w={220} count={30} seed={429} h={12} />
          <Grass x={1000} y={700} w={200} count={26} seed={431} h={12} />
        </svg>
      </Layer>

      {/* foreground bank */}
      <Layer depth={0.68}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <path
            d="M-160 880 C 160 824, 420 866, 740 842 C 1040 820, 1320 862, 1620 836 L 1620 980 L -160 980 Z"
            fill="#5e7a52"
            filter="url(#wet)"
            opacity="0.95"
          />
          <Grass x={-40} y={884} w={560} count={46} seed={433} h={22} fill="#44603e" />
          <Grass x={560} y={876} w={520} count={42} seed={435} h={20} fill="#44603e" />
          <Grass x={1080} y={868} w={460} count={38} seed={437} h={21} fill="#44603e" />
          <Blossom x={210} y={868} scale={2.4} />
          <Blossom x={742} y={856} scale={2.1} />
          <Blossom x={1236} y={852} scale={2.3} />
        </svg>
      </Layer>

      {!reduced && (
        <>
          <BirdFlight count={4} top={12} duration={74} delay={3} seed={441} />
          <BirdFlight count={3} top={20} duration={96} delay={40} seed={443} />
        </>
      )}
    </>
  );
}
