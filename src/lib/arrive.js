import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

/*
  Entrances that stay smooth while the page is busy.

  ScrollTrigger decides when; the browser's compositor does the moving. Each
  element is painted once, and its transform and opacity then run off the main
  thread, so scrolling, React and the scenes cannot make it stutter.
*/

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function arrive(trigger, elements, { from, duration, delay = 0, stagger = 0, start, fade = true }) {
  const els = [...elements];
  const running = [];
  els.forEach((el) => {
    el.style.willChange = "transform, opacity";
    if (fade) el.style.opacity = "0";
    else el.style.transform = from;
  });

  const rest = (el) => {
    el.style.opacity = "";
    el.style.transform = "";
  };

  const st = ScrollTrigger.create({
    trigger,
    start: `clamp(${start})`,
    once: true,
    onEnter: () => {
      els.forEach((el, i) => {
        const timing = { delay: (delay + i * stagger) * 1000, fill: "backwards" };
        running.push(el.animate([{ transform: from }, { transform: "none" }], { ...timing, duration: duration * 1000, easing: EASE }));
        if (fade) {
          running.push(el.animate([{ opacity: 0 }, { opacity: 1 }], { ...timing, duration: duration * 450, easing: "ease-out" }));
        }
        rest(el);
      });
    },
  });

  return () => {
    st.kill();
    running.forEach((a) => a.cancel());
    els.forEach((el) => {
      rest(el);
      el.style.willChange = "";
    });
  };
}
