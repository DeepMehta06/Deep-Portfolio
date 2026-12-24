import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Scene, { Layer, SceneArt, SceneContent } from "../world/Scene.jsx";
import MorningWindow from "../scenes/MorningWindow.jsx";
import Greeter from "../components/greeter/Greeter.jsx";
import WelcomeCard from "../components/greeter/WelcomeCard.jsx";
import { BirdFlight } from "../scenes/parts/creatures.jsx";
import { LeafMass, Vine, Blossom } from "../scenes/parts/foliage.jsx";
import { intro } from "../data/profile.js";
import { useWorld } from "../world/WorldProvider.jsx";
import useReducedMotion from "../hooks/useReducedMotion.js";
import useMediaQuery from "../hooks/useMediaQuery.js";

export default function HomeSection() {
  const root = useRef(null);
  const { scrollTo, entered } = useWorld();
  const reduced = useReducedMotion();
  const phone = useMediaQuery("(max-width: 600px), (pointer: coarse) and (max-height: 500px)");

  // The one authored moment on the page: the morning arriving. Everything
  // after this is either ambient or answers something the reader did.
  useGSAP(
    () => {
      if (reduced) {
        gsap.set(".hero-line__inner, .hero-sub, .hero-cta, .hero-cue", { clearProps: "all" });
        return;
      }
      gsap.set(".hero-line__inner", { yPercent: 118 });
      gsap.set([".hero-sub", ".hero-cta", ".hero-cue"], { opacity: 0 });

      // Held back behind the loading screen; it plays as the screen lifts.
      if (!entered) {
        gsap.set(".scene__art", { scale: 1.14, transformOrigin: "50% 42%", willChange: "transform" });
        return;
      }

      gsap
        .timeline({ delay: 0.15, defaults: { ease: "expo.out" } })
        .to(".scene__art", { scale: 1, duration: 2.6, clearProps: "transform,willChange" }, 0)
        .fromTo(".hero-haze", { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out" }, 0)
        .to(".hero-line__inner", { yPercent: 0, duration: 1.25, stagger: 0.11 }, 0.15)
        .to(".hero-sub", { opacity: 1, y: 0, duration: 1 }, "-=0.75")
        .to(".hero-cta", { opacity: 1, y: 0, duration: 0.8, stagger: 0.09 }, "-=0.6")
        .to(".hero-cue", { opacity: 1, duration: 0.9 }, "-=0.3");
    },
    { scope: root, dependencies: [reduced, entered] }
  );

  return (
    <Scene id="home" label="Home" className="home" travel={90}>
      <div ref={root} className="home__inner">
        <SceneArt>
          <MorningWindow />

          {/* Warm morning haze, brightest where the headline sits. It lifts
              the type off the sky without putting a panel over the art. */}
          <div className="hero-haze" />

          {!reduced && (
            <>
              <BirdFlight count={3} top={16} duration={62} delay={6} seed={11} />
              <BirdFlight count={5} top={25} duration={86} delay={34} seed={29} />
            </>
          )}

          {/* on the desk, so it shares the desk's plane */}
          {!phone && (
            <Layer depth={0.3}>
              <Greeter ready={entered} />
            </Layer>
          )}

          {/*
            Two planes of foliage, both nearer the reader than the window is.
            They are painted in shade — a leaf a hand's width from your eye
            is dark, not bright green — which is what lets them sit in front
            of the lit scene without looking pasted on.
          */}
          <Layer depth={0.5} className="home__foliage home__foliage--mid scene-layer--sway">
            <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
              <g filter="url(#wet)">
                <Vine
                  from={[-30, -20]}
                  p1={[130, 90]}
                  p2={[250, -30]}
                  to={[392, 72]}
                  leaves={14}
                  scale={1.7}
                  seed={303}
                  fill="#5a7a53"
                  stroke="#3f5739"
                  origin="0px 0px"
                  swayClass=""
                />
                <Vine
                  from={[1470, -10]}
                  p1={[1310, 96]}
                  p2={[1215, -24]}
                  to={[1062, 78]}
                  leaves={12}
                  scale={1.6}
                  seed={404}
                  fill="#55744f"
                  stroke="#3f5739"
                  origin="1470px -10px"
                  swayClass=""
                />
              </g>
              <g opacity="0.8">
                <Blossom x={214} y={62} scale={2.2} fill="#f7ead2" />
                <Blossom x={342} y={34} scale={1.7} fill="#f7ead2" />
                <Blossom x={1256} y={88} scale={2} fill="#f7ead2" />
              </g>
            </svg>
          </Layer>

          <Layer depth={1} className="home__foliage home__foliage--near scene-layer--sway">
            <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
              <g filter="url(#wet)">
                <LeafMass
                  x={-120}
                  y={-110}
                  w={390}
                  h={250}
                  count={30}
                  seed={101}
                  scale={2}
                  fill="#44603e"
                  dark="#33492f"
                  opacity={0.88}
                  origin="15% 0%"
                />
                <LeafMass
                  x={1190}
                  y={-120}
                  w={380}
                  h={260}
                  count={28}
                  seed={202}
                  scale={2}
                  fill="#44603e"
                  dark="#33492f"
                  opacity={0.85}
                  origin="85% 0%"
                />
                <LeafMass
                  x={-140}
                  y={760}
                  w={430}
                  h={240}
                  count={22}
                  seed={505}
                  scale={2.3}
                  fill="#3c5537"
                  dark="#2c4029"
                  opacity={0.82}
                  origin="20% 100%"
                />
              </g>
            </svg>
          </Layer>
        </SceneArt>

        <SceneContent className="home__content">
          <div className="home__copy">
            <h1 className="home__headline">
              <span className="hero-line">
                <span className="hero-line__inner">Building machine learning</span>
              </span>
              <span className="hero-line">
                <span className="hero-line__inner">
                  systems people can <em>actually</em>
                </span>
              </span>
              <span className="hero-line">
                <span className="hero-line__inner">
                  <em>trust.</em>
                </span>
              </span>
            </h1>

            <p className="hero-sub home__blurb">{intro.blurb}</p>

            <div className="home__actions">
              <a
                className="hero-cta btn btn-wood"
                href="/#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("projects");
                }}
              >
                Explore my work
              </a>
              <a
                className="hero-cta btn btn-ink"
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
              >
                Get in touch
              </a>
            </div>
          </div>

        </SceneContent>

        {phone && <WelcomeCard ready={entered} />}

        <button
          type="button"
          className="hero-cue home__cue"
          onClick={() => scrollTo("about")}
        >
          <span className="sr-only">Scroll to the study</span>
          <svg viewBox="0 0 24 40" width="22" height="36" aria-hidden="true" focusable="false">
            <rect x="1.2" y="1.2" width="21.6" height="37.6" rx="10.8" fill="none" stroke="currentColor" strokeWidth="1.6" opacity="0.65" />
            <circle className="home__cue-dot" cx="12" cy="11" r="3" fill="currentColor" />
          </svg>
        </button>
      </div>
    </Scene>
  );
}
