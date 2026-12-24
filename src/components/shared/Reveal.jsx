import { createElement, useLayoutEffect, useRef } from "react";
import arrive from "../../lib/arrive.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";

/**
 * Content arriving in the world.
 *
 * `settle` is for sheets of paper: they rise into place and straighten on
 * their pin. Everything else drifts up.
 */
export default function Reveal({ as = "div", children, className = "", delay = 0, settle = false, ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    return arrive(ref.current, [ref.current], {
      from: settle ? "translate3d(0, 56px, 0) rotate(-1.4deg)" : "translate3d(0, 34px, 0)",
      duration: settle ? 0.95 : 1,
      delay,
      start: settle ? "top 96%" : "top 92%",
    });
  }, [reduced, delay, settle]);

  return createElement(as, { ref, className, ...rest }, children);
}
