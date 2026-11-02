import { createElement, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../../hooks/useReducedMotion.js";

gsap.registerPlugin(ScrollTrigger);

/**
 * Content arriving in the world.
 *
 * `settle` is for physical things — a sheet of paper, a pinned card — which
 * drop and straighten rather than slide. Everything else gets a short lift
 * out of a slight defocus, which reads as coming into view rather than as a
 * transition effect.
 */
export default function Reveal({
  as = "div",
  children,
  className = "",
  delay = 0,
  settle = false,
  ...rest
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      gsap.from(ref.current, {
        opacity: 0,
        y: settle ? 26 : 16,
        rotate: settle ? -1.6 : 0,
        filter: settle ? "blur(2px)" : "blur(7px)",
        duration: settle ? 1 : 0.85,
        delay,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 86%", once: true },
      });
    },
    { scope: ref, dependencies: [reduced, delay, settle] }
  );

  return createElement(as, { ref, className, ...rest }, children);
}
