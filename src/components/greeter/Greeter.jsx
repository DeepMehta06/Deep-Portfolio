import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import PixelDeep from "./PixelDeep.jsx";
import useReducedMotion from "../../hooks/useReducedMotion.js";

/*
  The laptop and desktop welcome: a monitor on the morning desk with pixel Deep
  on it. It is placed in the desk drawing's own coordinates (see
  styles/greeter.css), and the screen switches on once the loading screen has
  lifted. Phones get WelcomeCard instead.
*/
export default function Greeter({ ready }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const picture = ".monitor__picture";
      if (!ready) {
        gsap.set(picture, { autoAlpha: 0 });
        return;
      }
      gsap.fromTo(
        picture,
        { autoAlpha: 0, scaleY: 0.02 },
        { autoAlpha: 1, scaleY: 1, duration: 0.55, delay: 1.6, ease: "expo.out" }
      );
    },
    { scope: ref, dependencies: [ready, reduced] }
  );

  return (
    <div ref={ref} className="greeter-stage">
      <div className="monitor">
        <div className="monitor__case">
          <div className="monitor__screen">
            <div className="monitor__picture">
              <PixelDeep />
              <div className="monitor__speech">
                <p className="monitor__hello">Welcome!</p>
                <p className="monitor__line">I'm Deep. Come on in.</p>
              </div>
            </div>
          </div>
        </div>
        <span className="monitor__neck" />
        <span className="monitor__base" />
      </div>
    </div>
  );
}
