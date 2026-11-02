import { useEffect, useRef } from "react";
import useReducedMotion from "../../hooks/useReducedMotion.js";

const FADE = 0.9;

/**
 * Seamless ambient loop for clips whose last frame does not match their
 * first. Two copies of the video run a hair out of phase and cross-fade
 * through the seam, so an ordinary clip loops without the visible jump a
 * plain `loop` attribute gives you — and without re-encoding the file.
 *
 * Under reduced motion only the poster is shown.
 */
export default function AmbientVideo({
  src,
  className = "",
  objectPosition = "center",
  alt = "",
  onReady,
}) {
  const aRef = useRef(null);
  const bRef = useRef(null);
  const frontRef = useRef("a");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    const a = aRef.current;
    const b = bRef.current;
    if (!a || !b) return undefined;

    let raf = 0;
    let cancelled = false;

    a.style.opacity = "1";
    b.style.opacity = "0";

    const start = async () => {
      try {
        await a.play();
        if (!cancelled) onReady?.();
      } catch {
        /* Autoplay refused. The painted still underneath stays up, which
           is a perfectly good resting state, so nothing is reported ready. */
      }
    };
    start();

    const tick = () => {
      if (cancelled) return;
      const front = frontRef.current === "a" ? a : b;
      const back = frontRef.current === "a" ? b : a;
      const d = front.duration;

      if (d && Number.isFinite(d) && front.currentTime > d - FADE) {
        if (back.paused) {
          back.currentTime = 0;
          back.play().catch(() => {});
        }
        const t = Math.min(1, (front.currentTime - (d - FADE)) / FADE);
        const eased = t * t * (3 - 2 * t);
        front.style.opacity = String(1 - eased);
        back.style.opacity = String(eased);
        if (t >= 1) {
          front.pause();
          frontRef.current = frontRef.current === "a" ? "b" : "a";
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Browsers suspend background video; resync rather than drift.
    const onVisible = () => {
      if (document.hidden) return;
      const front = frontRef.current === "a" ? a : b;
      front.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisible);
      a.pause();
      b.pause();
    };
  }, [reduced, src, onReady]);

  const shared = {
    muted: true,
    playsInline: true,
    preload: "auto",
    "aria-hidden": "true",
    tabIndex: -1,
    className: "ambient-video__el",
    style: { objectPosition },
  };

  // Under reduced motion nothing is mounted at all, so the still painted
  // behind this component is what the reader sees. No poster bitmap is
  // fetched and no video is decoded.
  if (reduced) return null;

  return (
    <div className={`ambient-video ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined}>
      <video ref={aRef} src={src} {...shared} />
      <video ref={bRef} src={src} {...shared} style={{ ...shared.style, opacity: 0 }} />
    </div>
  );
}
