import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Loader from "../components/shared/Loader.jsx";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

export default function Journey() {
  const { hash } = useLocation();
  const { scrollTo, entered } = useWorld();
  const [loaderOpen, setLoaderOpen] = useState(() => !entered);

  // Deep links and the browser's back button both land on a section rather
  // than at the top of the page. A deep link waits for the loading screen,
  // since the scroll lock holds the page still until the reader enters.
  useEffect(() => {
    const id = hash.replace("#", "");
    if (!id || !entered) return undefined;
    let cancelled = false;
    // Wait for the webfont before measuring: Fraunces is a good deal taller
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
        <HomeSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <WritingSection />
        <ContactSection />
      </main>
      <WorldFooter />
      {loaderOpen && <Loader onDone={() => setLoaderOpen(false)} />}
    </>
  );
}
