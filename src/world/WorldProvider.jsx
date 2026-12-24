import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { PHASES } from "./dayCycle.js";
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
  const progressRef = useRef(0);
  const reduced = useReducedMotion();
  const [entered, setEntered] = useState(introAlreadySeen);

  const enter = useCallback(() => {
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode: the intro simply plays again next time */
    }
    setEntered(true);
  }, []);

  // The hour of the day lives in a ref, read by the sky and the soundtrack on
  // their own schedule, so scrolling never re-renders React. It is anchored to
  // the sections rather than to page length: each one is reached at its own
  // hour however long the content above it grows.
  useEffect(() => {
    let anchors = [];
    const read = () => {
      const y = window.scrollY;
      const next = anchors.findIndex((a) => a.y > y);
      if (next === -1) progressRef.current = 1;
      else if (next === 0) progressRef.current = 0;
      else {
        const a = anchors[next - 1];
        const b = anchors[next];
        progressRef.current = a.at + ((b.at - a.at) * (y - a.y)) / (b.y - a.y || 1);
      }
    };
    const measure = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      anchors = SECTIONS.flatMap(({ id }, i) => {
        const el = document.getElementById(id);
        if (!el) return [];
        const top = el.getBoundingClientRect().top + window.scrollY;
        const y = i === 0 ? 0 : top + Math.max(0, el.offsetHeight - vh) * 0.3;
        return [{ y: Math.min(y, max), at: PHASES[i].at }];
      });
      read();
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("scroll", read, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", read);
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
  }, [entered]);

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
    () => ({ activeId, scrollTo, reduced, progressRef, lenisRef, entered, enter }),
    [activeId, scrollTo, reduced, lenisRef, entered, enter]
  );

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
}
