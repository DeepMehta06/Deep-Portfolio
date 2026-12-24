import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import PixelDeep from "./PixelDeep.jsx";
import useReducedMotion from "../../hooks/useReducedMotion.js";

/* The phone welcome: a short card with pixel Deep, which can be closed. */
export default function WelcomeCard({ ready }) {
  const ref = useRef(null);
  const [closed, setClosed] = useState(false);
  const reduced = useReducedMotion();
  const visible = ready && !closed;

  useGSAP(
    () => {
      if (!visible || reduced) return;
      gsap.fromTo(ref.current, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, delay: 1.5, ease: "back.out(1.5)" });
    },
    { dependencies: [visible, reduced] }
  );

  if (!visible) return null;

  const close = () => {
    if (reduced) setClosed(true);
    else gsap.to(ref.current, { autoAlpha: 0, y: 30, duration: 0.35, ease: "power2.in", onComplete: () => setClosed(true) });
  };

  return (
    <aside ref={ref} className="welcome" aria-label="Welcome">
      <button type="button" className="welcome__close" onClick={close}>
        <span className="sr-only">Close the welcome</span>
        <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true" focusable="false">
          <path d="M2 2 L14 14 M14 2 L2 14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
        </svg>
      </button>
      <PixelDeep />
      <div>
        <p className="welcome__hello">Welcome!</p>
        <p className="welcome__line">I'm Deep. Come on in.</p>
      </div>
    </aside>
  );
}
