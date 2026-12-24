import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SceneArt, SceneFinish } from "../../world/Scene.jsx";
import Village from "../../scenes/Village.jsx";
import { PLACES } from "../../scenes/places.jsx";
import Reveal from "../shared/Reveal.jsx";
import RevealHeading from "../shared/RevealHeading.jsx";
import useSidewaysPin from "../../hooks/useSidewaysPin.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import { useWorld } from "../../world/WorldProvider.jsx";

gsap.registerPlugin(ScrollTrigger);

/*
  The valley walked sideways, one project per screen.

  The painted village stays put while the three buildings slide along its path.
  Each building is drawn in the village's own coordinates, so it lands on the
  ground at any window shape. With a mouse, scrolling down drives the walk; on
  touch screens it is a swipe.
*/

/* Local drawing space of a building: ground at y 236, centred near x 135. */
const SCALE = 1.15;
const PLOT = `translate(${720 - 135 * SCALE} ${700 - 236 * SCALE}) scale(${SCALE})`;

/* Scroll timeline, in units of one move: rest, move, rest, move, rest. */
const HOLD = 0.35;
const length = (stops) => stops * HOLD + stops - 1;
const restingAt = (i, stops) => (HOLD / 2 + i * (HOLD + 1)) / length(stops);

const PANS = [
  [".pan-far", 2.5],
  [".pan-mid", 4],
  [".pan-near", 5],
];

export default function VillageWalk({ projects, onOpen }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const pinned = useSidewaysPin();
  const reduced = useReducedMotion();
  const { lenisRef } = useWorld();
  const stops = projects.length;

  useLayoutEffect(() => {
    if (!pinned) return undefined;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    track.scrollLeft = 0;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.5 },
        onUpdate: () => setIndex(Math.round(-gsap.getProperty(track, "xPercent") / 100)),
      });
      for (let i = 1; i < stops; i += 1) {
        timeline.to(track, { xPercent: -100 * i, duration: 1, ease: "power1.inOut" }, HOLD + (i - 1) * (HOLD + 1));
      }
      timeline.set({}, {}, length(stops));
      PANS.forEach(([plane, by]) => {
        timeline.fromTo(
          wrap.querySelectorAll(`${plane} .scene-layer__plane > svg`),
          { xPercent: by },
          { xPercent: -by, duration: length(stops), ease: "none" },
          0
        );
      });
    }, wrap);
    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      setIndex(0);
    };
  }, [pinned, stops]);

  const goTo = (i) => {
    if (pinned) {
      const wrap = wrapRef.current;
      const top = wrap.getBoundingClientRect().top + window.scrollY;
      const y = top + restingAt(i, stops) * (wrap.offsetHeight - window.innerHeight);
      if (lenisRef.current) lenisRef.current.scrollTo(y);
      else window.scrollTo(0, y);
    } else {
      const track = trackRef.current;
      track.scrollTo({ left: i * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
    }
  };

  const onSwipe = (event) => {
    const { scrollLeft, clientWidth } = event.currentTarget;
    setIndex(Math.round(scrollLeft / clientWidth));
  };

  return (
    <div
      ref={wrapRef}
      className={`walk ${pinned ? "walk--pinned" : "walk--swipe"}`}
      style={pinned ? { height: `${stops * 100}svh` } : undefined}
    >
      <div className="walk__stage">
        <SceneArt className="projects__panorama">
          <Village />
          <SceneFinish />
        </SceneArt>

        <div className="walk__copy">
          <RevealHeading className="scene-heading projects__heading">Three places I built something real.</RevealHeading>
          <Reveal as="p" className="scene-lede projects__lede" delay={0.15}>
            Scope decisions with the evidence attached, failures traced to their cause, and Indian
            Sign Language turned into words. Walk the path to see each one.
          </Reveal>
        </div>

        <ul ref={trackRef} className="walk__track" onScroll={pinned ? undefined : onSwipe}>
          {projects.map((p, i) => {
            const Building = PLACES[p.id];
            return (
              <li
                key={p.id}
                className="walk__stop"
                onFocus={(e) => {
                  if (pinned && e.target.matches(":focus-visible")) goTo(i);
                }}
              >
                <svg className="walk__place" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
                  <g transform={PLOT} onClick={() => onOpen(p.id)}>
                    <Building active={index === i} />
                  </g>
                </svg>

                <article className="paper walk__card">
                  <div className="walk__about">
                    <p className="walk__where annotation">{p.place}</p>
                    <h3 className="walk__name">{p.name}</h3>
                    <p className="walk__tagline">{p.tagline}</p>
                  </div>
                  <div className="walk__actions">
                    <button type="button" className="btn btn-wood" onClick={() => onOpen(p.id)}>
                      View more<span className="sr-only"> about {p.name}</span>
                    </button>
                    {p.links[0] && (
                      <a className="btn walk__git" href={p.links[0].href} target="_blank" rel="noreferrer">
                        <svg viewBox="0 0 16 16" width="17" height="17" aria-hidden="true" focusable="false">
                          <path
                            fill="currentColor"
                            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                          />
                        </svg>
                        GitHub<span className="sr-only"> repository for {p.name}</span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <nav className="walk__signs" aria-label="Projects in this valley">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`signpost ${index === i ? "is-active" : ""}`}
              aria-current={index === i ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span className="signpost__arm">
                <span className="signpost__place">{p.place}</span>
                <span className="signpost__name">{p.name}</span>
              </span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
