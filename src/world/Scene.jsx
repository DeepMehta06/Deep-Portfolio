import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../hooks/useReducedMotion.js";
import { sceneLight } from "./dayCycle.js";
import { pointer, subscribePointer } from "./pointer.js";
import { isLite } from "../lib/lite.js";

gsap.registerPlugin(ScrollTrigger);

/*
  One place in the world, filmed with one camera.

  Painted layers declare a depth from 0 (far distance) to 1 (right in front of
  the reader). The camera pushes in as a scene arrives, drifts while you read
  and pushes through as you leave, so near layers grow and slide faster than
  far ones. The pointer turns the camera slightly on top of that.

  Everything here moves by transform on layers that are painted once. A scene's
  loops pause while it is off screen, and its layers are hidden once it is more
  than a screen away.
*/
const PUSH = 0.16;
const TURN_X = 30;
const TURN_Y = 15;

export default function Scene({ id, label, children, className = "", travel = 130, tone = "light" }) {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || isLite) return;
      const el = root.current;

      gsap.utils.toArray("[data-depth]", el).forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth) || 0;
        const push = 1 + 0.02 + depth * PUSH;

        gsap.fromTo(
          layer,
          { y: travel * depth },
          {
            y: -travel * depth,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
        if (id !== "home") {
          gsap.fromTo(
            layer,
            { scale: push },
            {
              scale: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top top-=20%", scrub: true },
            }
          );
        }
        if (id !== "contact") {
          gsap.fromTo(
            layer,
            { scale: 1 },
            {
              scale: 1 + (push - 1) * 1.7,
              ease: "power2.in",
              immediateRender: false,
              scrollTrigger: { trigger: el, start: "bottom bottom", end: "bottom top", scrub: true },
            }
          );
        }
      });
    },
    { scope: root, dependencies: [reduced, travel, id] }
  );

  useEffect(() => {
    const el = root.current;
    const planes = [...el.querySelectorAll("[data-depth]")].map((layer) => ({
      node: layer.firstElementChild,
      depth: parseFloat(layer.dataset.depth) || 0,
    }));
    const canTurn = !reduced && window.matchMedia("(pointer: fine)").matches;
    let near = false;

    const turn = () => {
      if (!near) return;
      planes.forEach(({ node, depth }) => {
        node.style.transform = `translate3d(${(-pointer.x * TURN_X * depth).toFixed(2)}px, ${(-pointer.y * TURN_Y * depth).toFixed(2)}px, 0) scale(${1 + depth * 0.05})`;
      });
    };

    const awake = new IntersectionObserver(([e]) => el.toggleAttribute("data-awake", e.isIntersecting), {
      rootMargin: isLite ? "40% 0px" : "90% 0px",
    });
    const onScreen = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      el.toggleAttribute("data-onscreen", near);
    });
    awake.observe(el);
    onScreen.observe(el);

    let release;
    if (canTurn) {
      release = subscribePointer();
      gsap.ticker.add(turn);
    }
    return () => {
      awake.disconnect();
      onScreen.disconnect();
      if (canTurn) {
        gsap.ticker.remove(turn);
        release();
      }
    };
  }, [reduced]);

  return (
    <section
      id={id}
      ref={root}
      aria-label={label}
      data-tone={tone}
      className={`scene ${className}`}
      style={sceneLight(id)}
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
 * Light, shade, vignette and paper tooth, flattened into one overlay. It is
 * painted once per scene and never blends with what moves underneath.
 */
export function SceneFinish({ className = "" }) {
  return <span className={`scene__finish ${className}`} />;
}

/**
 * A room that stays put while its content scrolls through it.
 *
 * The stage is sticky and then pulled back out of the flow by a negative
 * margin, so it occupies no height of its own but stays pinned for the whole
 * section. A window cut into its wall therefore sits at the same place on
 * screen throughout, which lets the fixed sky behind the page show through.
 */
export function SceneStage({ children, className = "", lightX = "18%", lightY = "38%" }) {
  return (
    <div
      className={`scene__stage ${className}`}
      aria-hidden="true"
      style={{ "--scene-light-x": lightX, "--scene-light-y": lightY }}
    >
      {children}
      <SceneFinish />
    </div>
  );
}

/** A single depth plane. The outer box follows scroll, the inner the pointer. */
export function Layer({ depth = 0, children, className = "", style }) {
  return (
    <div className={`scene-layer ${className}`} data-depth={depth} style={style}>
      <div className="scene-layer__plane">{children}</div>
    </div>
  );
}

/** The readable content of a scene. */
export function SceneContent({ children, className = "" }) {
  return <div className={`scene__content ${className}`}>{children}</div>;
}
