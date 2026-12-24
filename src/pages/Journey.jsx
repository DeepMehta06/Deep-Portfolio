import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Loader from "../components/shared/Loader.jsx";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Seam from "../world/Seam.jsx";
import Sky from "../world/Sky.jsx";
import WorldDefs from "../scenes/parts/WorldDefs.jsx";
import WorldNav from "../components/nav/WorldNav.jsx";
import { useWorld } from "../world/WorldProvider.jsx";

import HomeSection from "../sections/HomeSection.jsx";
import AboutSection from "../sections/AboutSection.jsx";
import SkillsSection from "../sections/SkillsSection.jsx";
import ProjectsSection from "../sections/ProjectsSection.jsx";
import ExperienceSection from "../sections/ExperienceSection.jsx";
import WritingSection from "../sections/WritingSection.jsx";
import ContactSection from "../sections/ContactSection.jsx";
import WorldFooter from "../components/shared/WorldFooter.jsx";

const PLACES = [
  <HomeSection key="home" />,
  <Seam key="s1" seed={3} />,
  <AboutSection key="about" />,
  <Seam key="s2" seed={5} />,
  <SkillsSection key="skills" />,
  <Seam key="s3" seed={7} />,
  <ProjectsSection key="projects" />,
  <Seam key="s4" seed={11} fill="#5b6a3c" dark="#3a4529" />,
  <ExperienceSection key="experience" />,
  <Seam key="s5" seed={13} fill="#41533a" dark="#2a3727" />,
  <WritingSection key="writing" />,
  <Seam key="s6" seed={17} fill="#26352a" dark="#17211b" />,
  <ContactSection key="contact" />,
];

export default function Journey() {
  const { hash } = useLocation();
  const { scrollTo, entered } = useWorld();
  const [loaderOpen, setLoaderOpen] = useState(() => !entered);
  const closeLoader = useCallback(() => setLoaderOpen(false), []);

  // Behind the loading screen the world is built one place at a time, so the
  // sunrise keeps moving; it reads builtRef and rises with the real work.
  const [built, setBuilt] = useState(() => (entered ? PLACES.length : 0));
  const builtRef = useRef(0);
  useEffect(() => {
    builtRef.current = built / PLACES.length;
    if (built >= PLACES.length) return undefined;
    const next = setTimeout(
      () => startTransition(() => setBuilt((n) => Math.min(n + 1, PLACES.length))),
      built === 0 ? 450 : 60
    );
    return () => clearTimeout(next);
  }, [built]);

  // Deep links and the browser's back button both land on a section rather
  // than at the top of the page. A deep link waits for the loading screen,
  // since the scroll lock holds the page still until the reader enters.
  useEffect(() => {
    const id = hash.replace("#", "");
    if (!id || !entered) return undefined;
    let cancelled = false;
    // Wait for the webfont before measuring: the display face sets differently
    // than the fallback, and scrolling first lands you in the wrong place.
    const go = () => {
      if (cancelled) return;
      ScrollTrigger.refresh();
      scrollTo(id, { updateHash: false });
    };
    const ready = document.fonts?.ready ?? Promise.resolve();
    ready.then(() => {
      const t = setTimeout(go, 90);
      return t;
    });
    return () => {
      cancelled = true;
    };
  }, [hash, scrollTo, entered]);

  useEffect(() => {
    const onHash = () => {
      const id = window.location.hash.replace("#", "");
      if (id) scrollTo(id, { updateHash: false });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [scrollTo]);

  return (
    <>
      <a className="skip-link" href="#projects">
        Skip to the projects
      </a>
      <WorldDefs />
      <Sky />
      <WorldNav />
      <main id="journey" className="journey">
        {PLACES.slice(0, built)}
      </main>
      <WorldFooter />
      {loaderOpen && <Loader builtRef={builtRef} onDone={closeLoader} />}
    </>
  );
}
