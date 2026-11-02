import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../hooks/useReducedMotion.js";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis drives the page and ScrollTrigger reads from it, so there is exactly
 * one scroll authority. The instance is handed back through `lenisRef` for
 * navigation and for modals that need to lock the page.
 */
export default function SmoothScroll({ children, lenisRef }) {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    if (lenisRef) lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Layout settles after fonts and the hero poster land; without this the
    // parallax triggers are measured against the wrong page height.
    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(raf);
      lenis.destroy();
      if (lenisRef) lenisRef.current = null;
    };
  }, [lenisRef]);

  return children;
}
