import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SceneArt, SceneFinish } from "../../world/Scene.jsx";
import Village from "../../scenes/Village.jsx";
import { PLACES } from "../../scenes/places.jsx";
import Reveal from "../shared/Reveal.jsx";
import RevealHeading from "../shared/RevealHeading.jsx";
import GitHubLink from "./GitHubLink.jsx";
import useSidewaysPin from "../../hooks/useSidewaysPin.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import swipeHandlers from "../../lib/swipe.js";
import { isLite } from "../../lib/lite.js";
import { useWorld } from "../../world/WorldProvider.jsx";

gsap.registerPlugin(ScrollTrigger);

/*
  The valley walked sideways, one project per screen.

  The painted village stays put while the three buildings slide along its path.
  Each building is drawn in the village's own coordinates, so it lands on the
  ground at any window shape. Scrolling down drives the walk, on phones too, and
  a sideways swipe steps one project along.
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
      // phones keep the painting still and only move the buildings
      (isLite ? [] : PANS).forEach(([plane, by]) => {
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

  const swipe = swipeHandlers((step) => goTo(gsap.utils.clamp(0, stops - 1, index + step)));

  const onRowScroll = (event) => {
    const { scrollLeft, clientWidth } = event.currentTarget;
    setIndex(Math.round(scrollLeft / clientWidth));
  };

  return (
    <div
      ref={wrapRef}
      className={`walk ${pinned ? "walk--pinned" : "walk--swipe"}`}
      style={pinned ? { height: `${stops * 100}svh` } : undefined}
    >
      <div className="walk__stage" {...(pinned ? swipe : null)}>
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

        <ul ref={trackRef} className="walk__track" onScroll={pinned ? undefined : onRowScroll}>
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
                    <GitHubLink project={p} />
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
