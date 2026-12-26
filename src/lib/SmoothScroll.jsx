import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../hooks/useReducedMotion.js";

gsap.registerPlugin(ScrollTrigger);
// a phone's address bar sliding away is not a reason to remeasure the page
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Lenis drives the page and ScrollTrigger reads from it, so there is exactly
 * one scroll authority. The instance is handed back through `lenisRef` for
 * navigation and for modals that need to lock the page.
 */
export default function SmoothScroll({ children, lenisRef }) {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true, touchMultiplier: 1.6 });

    if (lenisRef) lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Layout settles after fonts land; without this the
    // parallax triggers are measured against the wrong page height.
    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    // Trigger positions are measured once, so anything that changes the page's
    // height later would leave entrances waiting at places never reached.
    let height = document.body.offsetHeight;
    let settle;
    const watch = new ResizeObserver(() => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        const next = document.body.offsetHeight;
        if (next === height) return;
        height = next;
        ScrollTrigger.refresh(true);
      }, 200);
    });
    watch.observe(document.body);

    return () => {
      clearTimeout(settle);
      watch.disconnect();
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(raf);
      lenis.destroy();
      if (lenisRef) lenisRef.current = null;
    };
  }, [lenisRef]);

  return children;
}
