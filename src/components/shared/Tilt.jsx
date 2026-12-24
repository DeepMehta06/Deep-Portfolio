import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useReducedMotion from "../../hooks/useReducedMotion.js";

/** A framed picture that turns a few degrees toward the pointer. */
export default function Tilt({ children, className = "" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    (_, contextSafe) => {
      if (reduced || !window.matchMedia("(pointer: fine)").matches) return undefined;
      const el = ref.current;
      const card = el.firstElementChild;
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.9, ease: "power3.out" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.9, ease: "power3.out" });

      const move = contextSafe((e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 13);
        rx(((e.clientY - r.top) / r.height - 0.5) * -10);
      });
      const leave = contextSafe(() => {
        rx(0);
        ry(0);
      });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref, dependencies: [reduced] }
  );

  return (
    <div ref={ref} className={`tilt ${className}`}>
      <div className="tilt__card">{children}</div>
    </div>
  );
}
