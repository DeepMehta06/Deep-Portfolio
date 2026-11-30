import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useWorld } from "../../world/WorldProvider.jsx";
import { useSound } from "../../audio/AudioProvider.jsx";
import { makeRand, between } from "../../scenes/parts/rand.js";

/*
  The sunrise before the day.

  The sun rises as the page actually loads: fonts and the page load drive its
  progress, and it never climbs faster than MIN_MS allows, so even a cached
  load plays the whole sunrise instead of flashing past it. Once it is up the
  reader chooses to enter with sound or quietly. That click is also the
  user gesture browsers require before they will play any audio.
*/

const MIN_MS = 2600;
const GIVE_UP_MS = 7000;
const LOCKED = "#journey, .world-nav, .skip-link, .world-footer";


function SpeakerIcon() {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8 H6 L10.5 4.5 V15.5 L6 12 H3 Z" />
      <path d="M13.4 7.4 C14.7 8.7 14.7 11.3 13.4 12.6" />
      <path d="M15.8 5.2 C18 7.7 18 12.3 15.8 14.8" />
    </svg>
  );
}

export default function Loader({ onDone }) {
  const { enter, lenisRef } = useWorld();
  const sound = useSound();
  const rootRef = useRef(null);
  const primaryRef = useRef(null);
  const leaving = useRef(false);
  const [ready, setReady] = useState(false);

  const stars = useMemo(() => {
    const r = makeRand(4242);
    return Array.from({ length: 80 }, () => ({
      x: between(r, 0, 1440),
      y: between(r, 0, 470),
      r: between(r, 0.7, 2),
      o: between(r, 0.4, 1),
    }));
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("is-loading");
    document.querySelectorAll(LOCKED).forEach((el) => el.setAttribute("inert", ""));

    let raf = 0;
    const lock = () => {
      const lenis = lenisRef.current;
      if (lenis) lenis.stop();
      else raf = requestAnimationFrame(lock);
    };
    lock();

    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("is-loading");
      document.querySelectorAll(LOCKED).forEach((el) => el.removeAttribute("inert"));
      lenisRef.current?.start();
      ScrollTrigger.refresh();
    };
  }, [lenisRef]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const t0 = performance.now();
    let fontsOk = !document.fonts;
    let shown = 0;
    let flagged = false;
    document.fonts?.ready.then(() => {
      fontsOk = true;
    });

    const tick = () => {
      if (leaving.current) return;
      const elapsed = performance.now() - t0;
      const loaded = document.readyState === "complete";
      let target = 0.12 + (fontsOk ? 0.44 : 0) + (loaded ? 0.44 : 0);
      if (elapsed > GIVE_UP_MS) target = 1;
      shown += (target - shown) * 0.045;
      const p = Math.min(shown, Math.min(1, elapsed / MIN_MS));
      root.style.setProperty("--p", p.toFixed(4));
      if (!flagged && p > 0.992) {
        flagged = true;
        setReady(true);
      }
    };

    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  useEffect(() => {
    if (ready) primaryRef.current?.focus({ preventScroll: true });
  }, [ready]);

  const go = (withSound) => {
    if (leaving.current) return;
    leaving.current = true;
    if (withSound) sound.enable();

    const root = rootRef.current;
    document.documentElement.classList.remove("is-loading");
    document.querySelectorAll(LOCKED).forEach((el) => el.removeAttribute("inert"));
    lenisRef.current?.start();
    root.style.setProperty("--p", "1");

    const sun = root.querySelector(".loader__sun-core").getBoundingClientRect();
    const bloom = root.querySelector(".loader__bloom");
    gsap.set(bloom, { left: sun.left + sun.width / 2, top: sun.top + sun.height / 2 });

    gsap
      .timeline({ onComplete: onDone })
      .to(root.querySelector(".loader__ui"), { opacity: 0, y: -14, duration: 0.45, ease: "power2.in" })
      .to(bloom, { scale: 3.2, opacity: 1, duration: 1.15, ease: "power2.in" }, "-=0.15")
      .call(enter, null, "-=0.55")
      .to(root, { opacity: 0, duration: 0.95, ease: "power1.inOut" }, "-=0.1");
  };

  return (
    <div ref={rootRef} className="loader" role="dialog" aria-modal="true" aria-labelledby="loader-name">
      <div className="loader__sky loader__sky--night" />
      <div className="loader__sky loader__sky--dawn" />

      <svg className="loader__scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="ld-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.85" />
            <stop offset="38%" stopColor="#f6a86a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f6a86a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="loader__stars">
          {stars.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fdf6e6" opacity={s.o} />
          ))}
        </g>

        <g className="loader__sun">
          <circle className="loader__sun-glow" cx="720" cy="560" r="400" fill="url(#ld-glow)" />
          <circle className="loader__sun-core" cx="720" cy="560" r="56" fill="#ffe7ae" />
        </g>

        <path
          className="loader__ridge loader__ridge--far"
          d="M-40 640 L140 560 L300 620 L470 540 L650 612 L820 548 L1000 622 L1180 556 L1330 618 L1480 570 L1480 900 L-40 900 Z"
        />
        <path
          className="loader__ridge loader__ridge--mid"
          d="M-40 706 C160 656 320 726 520 696 C720 666 900 730 1100 698 C1280 670 1400 706 1480 690 L1480 900 L-40 900 Z"
        />


        <g className="loader__village">
          {[
            [286, 702, 38, 26],
            [338, 708, 30, 22],
            [962, 712, 36, 26],
            [1018, 706, 30, 22],
            [1170, 700, 38, 28],
          ].map(([x, y, w, h], i) => (
            <g key={i}>
              <path d={`M${x - 5} ${y} L ${x + w / 2} ${y - h * 0.62} L ${x + w + 5} ${y} Z`} />
              <rect x={x} y={y} width={w} height={h} />
              <rect className="loader__lit" x={x + w * 0.22} y={y + h * 0.24} width="8" height="9" rx="1" />
              <rect className="loader__lit" x={x + w * 0.6} y={y + h * 0.24} width="8" height="9" rx="1" />
            </g>
          ))}
        </g>

        <path
          className="loader__ridge loader__ridge--near"
          d="M-40 790 C200 756 420 808 700 784 C980 760 1200 814 1480 776 L1480 900 L-40 900 Z"
        />

        <g className="loader__cat">
          <path d="M1062 802 C1060 762 1072 738 1092 738 C1112 738 1124 762 1122 802 Z" />
          <circle cx="1092" cy="721" r="17" />
          <path d="M1078 711 L1080 692 L1092 705 Z M1092 705 L1104 692 L1106 711 Z" />
          <path d="M1122 798 C1152 798 1158 772 1144 760" fill="none" strokeWidth="9" strokeLinecap="round" />
        </g>

      </svg>

      <div className="loader__bloom" />

      <div className={`loader__ui ${ready ? "is-ready" : ""}`}>
        <p id="loader-name" className="loader__name font-display">
          Deep Mehta
        </p>
        <p className="loader__line" aria-live="polite">
          {ready ? "Ready when you are." : "Opening the window…"}
        </p>

        <span className="loader__bar" aria-hidden="true">
          <i />
        </span>

        <div className="loader__actions">
          <button ref={primaryRef} type="button" className="btn btn-wood" disabled={!ready} onClick={() => go(true)}>
            <SpeakerIcon />
            Enter with sound
          </button>
          <button type="button" className="btn loader__quiet" disabled={!ready} onClick={() => go(false)}>
            Enter quietly
          </button>
        </div>

        <p className="loader__hint">The soundtrack is soft and generated live. Mute it any time from the top right.</p>
      </div>
    </div>
  );
}
