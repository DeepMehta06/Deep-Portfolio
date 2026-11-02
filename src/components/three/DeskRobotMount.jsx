import { Suspense, lazy, useEffect, useRef, useState } from "react";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";

const DeskRobot = lazy(() => import("./DeskRobot.jsx"));

/**
 * Gate for the one WebGL object on the page.
 *
 * Three.js is only fetched when a wide pointer-driven viewport scrolls the
 * workshop into view, and the canvas is torn down again when it leaves. On
 * a phone, under reduced motion, or without WebGL, the painted fallback
 * underneath is what ships and nothing is downloaded.
 */
export default function DeskRobotMount({ className = "", fallback = null }) {
  const holder = useRef(null);
  const [near, setNear] = useState(false);
  const [capable, setCapable] = useState(false);
  const wide = useMediaQuery("(min-width: 1024px)");
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!wide || !fine || reduced) return;
    try {
      const c = document.createElement("canvas");
      setCapable(Boolean(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setCapable(false);
    }
  }, [wide, fine, reduced]);

  useEffect(() => {
    const el = holder.current;
    if (!el || !capable) return undefined;
    const io = new IntersectionObserver(
      ([e]) => setNear(e.isIntersecting),
      { rootMargin: "240px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [capable]);

  const live = capable && near;

  return (
    <div ref={holder} className={className} aria-hidden="true">
      {live ? (
        <Suspense fallback={fallback}>
          <DeskRobot />
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}
