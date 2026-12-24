import { useLayoutEffect, useRef } from "react";
import arrive from "../../lib/arrive.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";

/** A section heading set word by word, each rising out of its own line. */
export default function RevealHeading({ children, className = "" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const words = [].concat(children).join("").trim().split(/\s+/);

  useLayoutEffect(() => {
    if (reduced) return undefined;
    return arrive(ref.current, ref.current.querySelectorAll(".word__inner"), {
      from: "translate3d(0, 118%, 0) rotate(4deg)",
      duration: 1.15,
      stagger: 0.06,
      start: "top 90%",
      fade: false,
    });
  }, [reduced]);

  return (
    <h2 ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="word">
            <span className="word__inner">{w}</span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}
