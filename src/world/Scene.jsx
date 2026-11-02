import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../hooks/useReducedMotion.js";

gsap.registerPlugin(ScrollTrigger);

/**
 * One place in the world.
 *
 * Painted layers declare a `depth` from 0 (pinned to the far distance) to 1
 * (right in front of the reader). The section translates each layer by
 * depth × travel as it crosses the viewport, so distance reads as parallax
 * rather than as a zoom. Text never moves.
 */
export default function Scene({
  id,
  label,
  children,
  className = "",
  travel = 130,
  tone = "light",
}) {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const layers = gsap.utils.toArray("[data-depth]", root.current);
      if (!layers.length) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      layers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth) || 0;
        tl.fromTo(
          layer,
          { y: travel * depth },
          { y: -travel * depth, ease: "none" },
          0
        );
      });
    },
    { scope: root, dependencies: [reduced, travel] }
  );

  return (
    <section
      id={id}
      ref={root}
      aria-label={label}
      data-tone={tone}
      className={`scene ${className}`}
    >
      {children}
    </section>
  );
}

/** Container for the painted layers of a scene. */
export function SceneArt({ children, className = "" }) {
  return (
    <div className={`scene__art ${className}`} aria-hidden="true">
      {children}
    </div>
  );
}

/**
 * A room that stays put while its content scrolls through it.
 *
 * The stage is sticky and then pulled back out of the flow by a negative
 * margin, so it occupies no height of its own but stays pinned for the
 * whole section. Because it is always exactly one viewport tall, a window
 * cut into its wall sits at the same place on screen throughout — which is
 * what lets the one fixed sky behind the page show through it.
 */
export function SceneStage({
  children,
  className = "",
  grain = true,
  vignette = true,
  light = true,
  lightX = "18%",
  lightY = "38%",
}) {
  return (
    <div
      className={`scene__stage ${className}`}
      aria-hidden="true"
      style={{ "--scene-light-x": lightX, "--scene-light-y": lightY }}
    >
      {children}
      {light && (
        <>
          <span className="scene__shade" />
          <span className="scene__light" />
        </>
      )}
      {vignette && <span className="scene__vignette" />}
      {grain && <span className="scene__grain" />}
    </div>
  );
}

/** A single parallax depth plane. */
export function Layer({ depth = 0, children, className = "", style }) {
  return (
    <div className={`scene-layer ${className}`} data-depth={depth} style={style}>
      {children}
    </div>
  );
}

/** The readable content of a scene. */
export function SceneContent({ children, className = "" }) {
  return <div className={`scene__content ${className}`}>{children}</div>;
}
