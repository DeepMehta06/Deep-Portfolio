import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { applyDay, sampleDay } from "./dayCycle.js";
import useReducedMotion, { prefersReducedMotion } from "../hooks/useReducedMotion.js";

const SEEN_KEY = "dm-entered";

/*
  The loading screen plays once per browser session. It is skipped for
  reduced-motion readers, and a reload within the same session goes straight
  to the page. Add ?intro to the URL to see it again.
*/
function introAlreadySeen() {
  if (prefersReducedMotion()) return true;
  try {
    if (new URLSearchParams(window.location.search).has("intro")) return false;
    return window.sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export const SECTIONS = [
  { id: "home", label: "Home", nav: "Home" },
  { id: "about", label: "About", nav: "About" },
  { id: "skills", label: "Skills", nav: "Skills" },
  { id: "projects", label: "Projects", nav: "Projects" },
  { id: "experience", label: "Experience & research", nav: "Research" },
  { id: "writing", label: "Writing", nav: "Writing" },
  { id: "contact", label: "Contact", nav: "Contact" },
];

const WorldContext = createContext(null);

export function useWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error("useWorld must be used inside <WorldProvider>");
  return ctx;
}

export default function WorldProvider({ children, lenisRef }) {
  const [activeId, setActiveId] = useState("home");
  const [phaseId, setPhaseId] = useState("morning");
  const progressRef = useRef(0);
  const reduced = useReducedMotion();
  const phaseIdRef = useRef("morning");
  const [entered, setEntered] = useState(introAlreadySeen);

  const enter = useCallback(() => {
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode: the intro simply plays again next time */
    }
    setEntered(true);
  }, []);

  // Drive the atmosphere straight from scroll position on the ticker, with no
  // React state in the hot path. Only the coarse phase name is lifted into
  // state, and only when it actually changes.
  useEffect(() => {
    const read = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (Math.abs(p - progressRef.current) < 0.0004) return;
      progressRef.current = p;
      const day = sampleDay(p);
      applyDay(day);
      if (day.id !== phaseIdRef.current) {
        phaseIdRef.current = day.id;
        setPhaseId(day.id);
      }
    };

    read();
    gsap.ticker.add(read);
    window.addEventListener("resize", read);
    return () => {
      gsap.ticker.remove(read);
      window.removeEventListener("resize", read);
    };
  }, []);

  // Active section for the navigation. A band across the middle of the
  // viewport decides, so a section counts as current while you are reading it
  // rather than the moment its top edge appears.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback(
    (id, { updateHash = true } = {}) => {
      const el = document.getElementById(id);
      if (!el) return;
      const lenis = lenisRef?.current;
      if (lenis && !reduced) {
        lenis.scrollTo(el, { offset: 0, duration: 1.4 });
      } else {
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      }
      if (updateHash) {
        const next = id === "home" ? "/" : `/#${id}`;
        window.history.replaceState(null, "", next);
      }
    },
    [lenisRef, reduced]
  );

  const value = useMemo(
    () => ({ activeId, phaseId, scrollTo, reduced, progressRef, lenisRef, entered, enter }),
    [activeId, phaseId, scrollTo, reduced, lenisRef, entered, enter]
  );

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
}
