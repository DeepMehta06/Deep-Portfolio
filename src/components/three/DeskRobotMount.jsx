import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import { useWorld } from "../../world/WorldProvider.jsx";
import useReducedMotion from "../../hooks/useReducedMotion.js";

const DeskRobot = lazy(() => import("./DeskRobot.jsx"));
const STILL_MS = 1100;

/* No WebGL on this machine: the painted robot stays. */
class PaintedInstead extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Gate for the one WebGL object on the page.
 *
 * Opening a WebGL context stalls the page for a moment, so it happens once,
 * and only when the reader has arrived and has stopped scrolling. Until then,
 * and on a phone, under reduced motion or without WebGL, the painted robot is
 * what shows. The canvas only renders while it is near the screen.
 */
export default function DeskRobotMount({ className = "", fallback = null }) {
  const holder = useRef(null);
  const [near, setNear] = useState(false);
  const [awake, setAwake] = useState(false);
  const { entered } = useWorld();
  const wide = useMediaQuery("(min-width: 1024px)");
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useReducedMotion();
  const wanted = entered && wide && fine && !reduced && "WebGL2RenderingContext" in window;

  useEffect(() => {
    if (!wanted || awake) return undefined;
    let timer = 0;
    const wait = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setAwake(true), STILL_MS);
    };
    // Past the hero's own entrance before the first attempt.
    timer = setTimeout(wait, 3000);
    window.addEventListener("scroll", wait, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", wait);
    };
  }, [wanted, awake]);

  useEffect(() => {
    if (!awake) return undefined;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "240px 0px" });
    io.observe(holder.current);
    return () => io.disconnect();
  }, [awake]);

  return (
    <div ref={holder} className={className} aria-hidden="true">
      {wanted && awake ? (
        <PaintedInstead fallback={fallback}>
          <Suspense fallback={fallback}>
            <DeskRobot running={near} />
          </Suspense>
        </PaintedInstead>
      ) : (
        fallback
      )}
    </div>
  );
}
