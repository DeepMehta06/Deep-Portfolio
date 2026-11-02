import { useEffect, useRef, useState } from "react";
import { Layer } from "../world/Scene.jsx";
import { House, Lantern, Railing, Mug } from "./parts/objects.jsx";
import { Bush, Cypress, Grass, PottedPlant, Vine, LeafMass, Blossom } from "./parts/foliage.jsx";
import { Fireflies, SittingCat } from "./parts/creatures.jsx";
import { makeRand, between } from "./parts/rand.js";
import useReducedMotion from "../hooks/useReducedMotion.js";

const PAR = "xMidYMax slice";

/* The town below, mostly asleep. A few windows are still on. */
function Town() {
  const rand = makeRand(90210);
  const rows = [];
  for (let i = 0; i < 26; i += 1) {
    rows.push({
      x: -60 + i * 60 + between(rand, -14, 14),
      y: 560 + between(rand, -18, 26),
      w: between(rand, 38, 70),
      h: between(rand, 32, 60),
      seed: 800 + i,
      chimney: i % 5 === 0,
    });
  }
  return (
    <g opacity="0.95">
      {rows.map((r, i) => (
        <House
          key={i}
          x={r.x}
          y={r.y}
          w={r.w}
          h={r.h}
          seed={r.seed}
          windows={2}
          lit
          chimney={r.chimney}
          roof="#3d4256"
          wall="#4a4c63"
        />
      ))}
    </g>
  );
}

/** A shooting star that crosses rarely enough to feel like luck. */
function ShootingStar({ delay = 0 }) {
  return (
    <g className="shooting-star" style={{ animationDelay: `${delay}s` }}>
      <path d="M0 0 L -76 30" stroke="#fdf6e6" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <circle r="2.6" fill="#fff8e8" />
    </g>
  );
}

/**
 * The balcony — night.
 *
 * The end of the day the page has been travelling through. The stars and
 * the sky are the page's own fixed atmosphere, now fully dark; everything
 * here is the balcony, the town below it, and the cat.
 */
export default function NightBalcony() {
  const [look, setLook] = useState(null);
  const svgRef = useRef(null);
  const reduced = useReducedMotion();

  // The cat watches the pointer. It never watches a touch, and it never
  // watches anything under reduced motion.
  useEffect(() => {
    if (reduced) return undefined;
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const el = svgRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width * 0.78;
      const cy = r.top + r.height * 0.64;
      const dx = (e.clientX - cx) / (r.width * 0.5);
      const dy = (e.clientY - cy) / (r.height * 0.5);
      setLook({ x: dx, y: dy });
    };
    const onLeave = () => setLook(null);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <>
      {/* the valley, asleep */}
      <Layer depth={0.03}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <g filter="url(#far-deep)" opacity="0.9">
            <path
              d="M-120 486 L 120 300 L 300 430 L 486 262 L 690 424 L 860 318 L 1060 448 L 1250 300 L 1440 442 L 1620 348 L 1620 700 L -120 700 Z"
              fill="#232842"
            />
            <path d="M486 262 L 540 310 L 572 288 L 616 336 L 486 336 Z" fill="#8d93b4" opacity="0.5" />
            <path d="M1250 300 L 1296 342 L 1326 322 L 1364 366 L 1250 366 Z" fill="#8d93b4" opacity="0.45" />
          </g>
          <path
            d="M-120 520 C 180 470, 420 548, 720 512 C 1000 478, 1260 540, 1620 500 L 1620 760 L -120 760 Z"
            fill="#272c47"
            filter="url(#far)"
          />
        </svg>
      </Layer>

      {/* the town */}
      <Layer depth={0.11}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <Town />
          <g opacity="0.8">
            <Cypress x={190} y={562} h={54} w={15} fill="#1e2438" light="#2c3450" />
            <Cypress x={742} y={574} h={48} w={13} fill="#1e2438" light="#2c3450" />
            <Cypress x={1196} y={556} h={58} w={16} fill="#1e2438" light="#2c3450" />
          </g>
          <path
            d="M-120 620 C 220 592, 520 630, 840 606 C 1120 586, 1380 622, 1620 600 L 1620 780 L -120 780 Z"
            fill="#1e2338"
          />
          {/* the glow the town throws up into the night */}
          <path
            d="M-120 540 C 220 512, 520 552, 840 528 C 1120 508, 1380 544, 1620 522 L 1620 640 L -120 640 Z"
            fill="#f0b46c"
            opacity="0.08"
            filter="url(#far-deep)"
          />
        </svg>
      </Layer>

      {/* the balcony */}
      <Layer depth={0.3}>
        <svg ref={svgRef} viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          {/* planting along the balcony edge */}
          <g opacity="0.95">
            <Bush x={-40} y={706} w={150} h={62} seed={901} fill="#2f4535" shade="#223328" light="#3e5742" />
            <Bush x={1320} y={700} w={160} h={66} seed={903} fill="#2f4535" shade="#223328" light="#3e5742" />
            <Grass x={120} y={708} w={200} count={24} seed={905} h={14} fill="#2c4130" />
            <Grass x={1120} y={702} w={200} count={24} seed={907} h={14} fill="#2c4130" />
          </g>

          <Railing x={-80} y={660} w={1620} h={72} posts={22} />

          {/* the cat, up on the rail */}
          <SittingCat x={1042} y={666} scale={1.08} look={look} glowEyes />

          {/* floor of the balcony */}
          <rect x="-200" y="730" width="1900" height="220" fill="#44362a" />
          <rect x="-200" y="730" width="1900" height="7" fill="#6b5236" opacity="0.7" />
          <g opacity="0.3">
            {Array.from({ length: 16 }, (_, i) => (
              <rect key={i} x={i * 110 - 160} y="737" width="4" height="220" fill="#241c16" />
            ))}
          </g>

          <PottedPlant x={238} y={742} scale={1.3} seed={909} leaves={12} potFill="#8a5f3e" />
          <PottedPlant x={1368} y={748} scale={1.15} seed={911} leaves={10} potFill="#8a5f3e" />
          <Mug x={420} y={690} scale={0.78} steam body="#6b7a8c" />

          {/* lanterns strung above */}
          <g>
            <path d="M-40 118 C 300 196, 740 176, 1480 126" fill="none" stroke="#2e2a3c" strokeWidth="2.5" />
            {[180, 420, 660, 900, 1140, 1360].map((x, i) => (
              <Lantern key={x} x={x} y={222 + (i % 2) * 18} scale={1.25} lit hang={66} delay={i * 0.7} />
            ))}
          </g>
        </svg>
      </Layer>

      {/* nearest planting, out of focus */}
      <Layer depth={0.72}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio={PAR} focusable="false">
          <g filter="url(#wet)" opacity="0.92">
            <LeafMass x={-140} y={-70} w={330} h={240} count={18} seed={913} scale={1.95} fill="#24341f" dark="#17220f" origin="10% 0%" />
            <LeafMass x={1240} y={-90} w={330} h={240} count={18} seed={915} scale={1.95} fill="#24341f" dark="#17220f" origin="90% 0%" />
          </g>
          <g transform="translate(60 180)">
            <Vine from={[0, -60]} p1={[90, 70]} p2={[-20, 160]} to={[70, 262]} leaves={12} scale={0.9} seed={917} fill="#2f4535" stroke="#223328" origin="0px -60px" />
          </g>
          <Blossom x={214} y={340} scale={2.2} fill="#e8e2cf" heart="#c58f5a" />
          <Blossom x={92} y={262} scale={1.8} fill="#e8e2cf" heart="#c58f5a" />
        </svg>
      </Layer>

      {!reduced && (
        <>
          <Fireflies count={16} seed={919} />
          <svg className="night-stars" viewBox="0 0 1440 900" preserveAspectRatio="none" focusable="false" aria-hidden="true">
            <g transform="translate(1100 160)">
              <ShootingStar delay={9} />
            </g>
            <g transform="translate(540 110)">
              <ShootingStar delay={31} />
            </g>
          </svg>
        </>
      )}
    </>
  );
}
