import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useWorld } from "../../world/WorldProvider.jsx";
import LoaderScene from "./LoaderScene.jsx";

/*
  The sunrise before the day.

  The sun rises as the page actually loads and never faster than MIN_MS, so a
  cached visit still sees it come up. Then the camera flies over the hills,
  through the light, and lands at the desk by the window. Nothing to click; a
  click or a key press skips straight to the flight.
*/

const MIN_MS = 3000;
const GIVE_UP_MS = 7000;
const LOCKED = "#journey, .world-nav, .skip-link, .world-footer";
const NAME = [..."Deep Mehta"];
const MIDDLE = (NAME.length - 1) / 2;
const clamp01 = gsap.utils.clamp(0, 1);

/* What each plane does as the sun rises, besides settling into place. */
const FADES = {
  stars: (p) => 1 - p * 1.25,
  graphs: (p) => 1.6 - p * 2.1,
  sun: (p) => 0.25 + p * 0.75,
  clouds: (p) => 0.06 + p * 0.9,
  birds: (p) => p * 4 - 2.3,
  glints: (p) => p * 1.5 - 0.5,
  dawn: (p) => p,
  veil: (p) => (1 - p) * 0.92,
};

export default function Loader({ builtRef, onDone }) {
  const { enter, lenisRef } = useWorld();
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const html = document.documentElement;
    const locked = [...document.querySelectorAll(LOCKED)];
    html.classList.add("is-loading");
    locked.forEach((el) => el.setAttribute("inert", ""));

    let raf = 0;
    const lock = () => {
      if (lenisRef.current) lenisRef.current.stop();
      else raf = requestAnimationFrame(lock);
    };
    lock();

    const faders = [...root.querySelectorAll("[data-role]")].map((node) => [node, FADES[node.dataset.role]]);
    const risers = [...root.querySelectorAll("[data-rise]")].map((node) => [node, Number(node.dataset.rise)]);
    const lamps = [...root.querySelectorAll("[data-out]")].map((node) => [node, Number(node.dataset.out)]);
    const bar = root.querySelector(".loader__bar i");
    const flock = root.querySelector('[data-role="birds"]');

    // Only opacity and transform, set straight on finished planes.
    const draw = (p) => {
      faders.forEach(([node, fade]) => {
        node.style.opacity = clamp01(fade(p));
      });
      risers.forEach(([node, rise]) => {
        node.style.transform = `translate3d(0, ${((1 - p) * rise * window.innerHeight) / 900}px, 0)`;
      });
      flock.style.transform = `translate3d(${p * 180 - 150}px, ${70 - p * 80}px, 0)`;
      lamps.forEach(([node, out]) => node.classList.toggle("is-out", p > out));
      bar.style.transform = `scaleX(${p})`;
    };

    let current = 0;
    let flight = null;
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      cancelAnimationFrame(raf);
      html.classList.remove("is-loading");
      locked.forEach((el) => el.removeAttribute("inert"));
      lenisRef.current?.start();
    };

    // Unlocking the page costs a full restyle. It happens while the screen is
    // plain light, and the fade only begins once that frame is out.
    const land = () => {
      root.classList.add("is-landing");
      release();
      enter();
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          flight = gsap.to(root.querySelector(".loader__bloom"), { opacity: 0, duration: 1.05, ease: "power1.inOut", onComplete: onDone });
        });
      });
    };

    const fly = () => {
      if (flight) return;
      gsap.ticker.remove(tick);
      flight = gsap.timeline({ onComplete: land });
      const sunrise = { p: current };
      flight.to(sunrise, { p: 1, duration: 0.3, ease: "power1.out", onUpdate: () => draw(sunrise.p) }, 0);
      flight.to(root.querySelector(".loader__ui"), { autoAlpha: 0, y: -60, scale: 1.12, duration: 0.75, ease: "power2.in" }, 0.1);

      // Fly at the sun, wherever this screen's crop has put it.
      const unit = Math.max(window.innerWidth / 1440, window.innerHeight / 900);
      const transformOrigin = `50% ${window.innerHeight - 394 * unit}px`;
      root.querySelectorAll("[data-z]").forEach((plane) => {
        const z = Number(plane.dataset.z);
        flight.to(plane, { scale: 1 + z * 5.2, y: z * z * 620, transformOrigin, duration: 1.65, ease: "power3.in" }, 0);
      });
      flight.to(root.querySelector(".loader__bloom"), { scale: 1, autoAlpha: 1, duration: 1, ease: "power2.in" }, 0.62);
    };

    const start = performance.now();
    let fontsReady = !document.fonts;
    let measured = false;
    let skipped = false;
    let shown = 0;
    document.fonts?.ready.then(() => {
      fontsReady = true;
    });

    function tick(_, dt) {
      const elapsed = performance.now() - start;
      const built = builtRef.current;
      const outside = elapsed > GIVE_UP_MS ? 1 : (fontsReady ? 0.5 : 0) + (document.readyState === "complete" ? 0.5 : 0);
      const target = 0.06 + built * 0.6 + outside * 0.34;
      // Measured while it is still dark, so nothing is left to do on landing.
      if (built === 1 && fontsReady && !measured) {
        measured = true;
        ScrollTrigger.refresh();
      }
      shown += (target - shown) * (1 - Math.exp(-dt / 240));
      const t = Math.min(shown, elapsed / MIN_MS);
      current = t * t * (3 - 2 * t);
      draw(current);
      if (t > 0.995 || (skipped && built === 1)) fly();
    }
    const skip = () => {
      skipped = true;
    };

    draw(0);
    gsap.ticker.add(tick);

    root.addEventListener("click", skip);
    window.addEventListener("keydown", skip);

    return () => {
      gsap.ticker.remove(tick);
      cancelAnimationFrame(raf);
      flight?.kill();
      root.removeEventListener("click", skip);
      window.removeEventListener("keydown", skip);
      release();
    };
  }, [builtRef, enter, lenisRef, onDone]);

  return (
    <div ref={rootRef} className="loader">
      <div className="loader__sky loader__sky--night" />
      <div className="loader__sky loader__sky--dawn" data-role="dawn" />
      <LoaderScene />
      <div className="loader__bloom" />

      <div className="loader__ui" role="status">
        <p className="loader__name font-display">
          <span className="sr-only">Deep Mehta</span>
          <span aria-hidden="true">
            {NAME.map((c, i) => (
              <span key={i} className="loader__letter">
                <i style={{ "--i": i, "--d": Math.abs(i - MIDDLE) }}>{c === " " ? "\u00a0" : c}</i>
              </span>
            ))}
          </span>
        </p>
        <p className="loader__line">Opening the window…</p>
        <span className="loader__bar" aria-hidden="true">
          <i />
        </span>
      </div>
    </div>
  );
}
