import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Emblem from "./Emblem.jsx";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import { isLite } from "../../lib/lite.js";
import { useWorld } from "../../world/WorldProvider.jsx";

gsap.registerPlugin(ScrollTrigger);

/*
  Postcards on a line, read sideways.

  On a roomy laptop screen the line holds still on screen and scrolling down
  draws it along. On phones, small windows and with reduced motion it is an
  ordinary row to swipe, which needs no script at all.
*/
export default function Gallery({ projects, onOpen }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const travel = useRef(0);
  const { lenisRef } = useWorld();
  const roomy = useMediaQuery("(min-width: 900px) and (min-height: 600px)");
  const reduced = useReducedMotion();
  const pinned = roomy && !reduced && !isLite;

  useLayoutEffect(() => {
    if (!pinned) return undefined;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const fill = wrap.querySelector(".trail__progress i");

    const size = () => {
      travel.current = Math.max(0, track.scrollWidth - track.clientWidth);
      wrap.style.height = `calc(100svh + ${travel.current}px)`;
    };
    size();
    ScrollTrigger.addEventListener("refreshInit", size);

    const scrollTrigger = { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true };
    const tweens = [
      gsap.to(track, { x: () => -travel.current, ease: "none", scrollTrigger }),
      gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...scrollTrigger } }),
    ];
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", size);
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
      gsap.set([track, fill], { clearProps: "transform" });
      wrap.style.height = "";
    };
  }, [pinned]);

  // Tabbing to a card that is off to the side scrolls the page until it is in.
  const bringIntoView = (event) => {
    if (!pinned || !event.target.matches(":focus-visible")) return;
    const card = event.target.closest("li");
    const offset = gsap.utils.clamp(0, travel.current, card.offsetLeft - card.offsetWidth);
    const y = wrapRef.current.getBoundingClientRect().top + window.scrollY + offset;
    if (lenisRef.current) lenisRef.current.scrollTo(y);
    else window.scrollTo(0, y);
  };

  return (
    <div ref={wrapRef} className={`trail ${pinned ? "trail--pinned" : "trail--swipe"}`}>
      <div className="trail__stick">
        <header className="trail__head">
          <h3 className="trail__title">Further along the path</h3>
          <p className="trail__hint">{pinned ? "Keep scrolling to walk past them." : "Swipe sideways to see them all."}</p>
        </header>

        <ul ref={trackRef} className="trail__track">
          {projects.map((p) => (
            <li key={p.id} className="trail__item">
              <article className="paper trail__card" onFocus={bringIntoView}>
                <div className="trail__art">
                  <Emblem id={p.id} />
                </div>
                <p className="trail__place annotation">{p.place}</p>
                <h4 className="trail__name">{p.name}</h4>
                <p className="trail__tagline">{p.tagline}</p>
                <div className="trail__foot">
                  <span className="trail__period tnum">{p.period}</span>
                  <button type="button" className="trail__open" onClick={() => onOpen(p.id)}>
                    Open the journal<span className="sr-only"> for {p.name}</span>
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {pinned && (
          <span className="trail__progress" aria-hidden="true">
            <i />
          </span>
        )}
      </div>
    </div>
  );
}
