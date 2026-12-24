import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Scene, { SceneArt, SceneContent, SceneFinish } from "../world/Scene.jsx";
import Village from "../scenes/Village.jsx";
import { PLACES } from "../scenes/places.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import RevealHeading from "../components/shared/RevealHeading.jsx";
import Tilt from "../components/shared/Tilt.jsx";
import ProjectJournal from "../components/projects/ProjectJournal.jsx";
import Gallery from "../components/projects/Gallery.jsx";
import { projects, moreProjects } from "../data/projects.js";
import useReducedMotion from "../hooks/useReducedMotion.js";
import { useWorld } from "../world/WorldProvider.jsx";

gsap.registerPlugin(ScrollTrigger);

/* A wooden crossroads sign, one arm per place. */
function Signpost({ project, active, onHover, onSelect }) {
  return (
    <button
      type="button"
      className={`signpost ${active ? "is-active" : ""}`}
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(project.id)}
      onBlur={() => onHover(null)}
      onClick={() => onSelect(project.id)}
    >
      <span className="signpost__arm">
        <span className="signpost__place">{project.place}</span>
        <span className="signpost__name">{project.name}</span>
      </span>
    </button>
  );
}

export default function ProjectsSection() {
  const { lenisRef } = useWorld();
  const [active, setActive] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [open, setOpen] = useState(null);
  const entriesRef = useRef(null);
  const mapRef = useRef(null);
  const reduced = useReducedMotion();

  // Whichever entry is being read lights its building on the map above.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (seen[0]) setActive(seen[0].target.dataset.project);
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );
    const nodes = entriesRef.current?.querySelectorAll("[data-project]") ?? [];
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  // The village assembles itself: each building rises out of the hillside as
  // the camera arrives, then the signs swing up in the same order.
  useGSAP(
    () => {
      if (reduced) return;
      const scrollTrigger = { trigger: ".projects__map", start: "top 62%", once: true };
      gsap.from(".plot-rise", {
        yPercent: 26,
        autoAlpha: 0,
        duration: 1.5,
        stagger: 0.16,
        ease: "back.out(1.25)",
        scrollTrigger,
      });
      gsap.from(".signpost", {
        y: 46,
        rotate: -9,
        autoAlpha: 0,
        duration: 1.2,
        delay: 0.45,
        stagger: 0.12,
        ease: "back.out(1.6)",
        clearProps: "transform",
        scrollTrigger,
      });
    },
    { scope: mapRef, dependencies: [reduced] }
  );

  const closeJournal = useCallback(() => setOpen(null), []);
  const lit = hovered ?? active;
  const openProject = [...projects, ...moreProjects].find((p) => p.id === open) ?? null;

  return (
    <Scene id="projects" label="Projects" className="projects" travel={48}>
      <div className="projects__map" ref={mapRef}>
        <SceneArt className="projects__panorama">
          <Village active={lit} onSelect={(id) => setOpen(id)} />
          <SceneFinish />
        </SceneArt>

        <SceneContent className="projects__map-content">
          <div className="projects__map-copy">
            <RevealHeading className="scene-heading projects__heading">Three places I built something real.</RevealHeading>
            <Reveal as="p" className="scene-lede projects__lede" delay={0.15}>
              Scope decisions with the evidence attached, failures traced to their cause, and Indian
              Sign Language turned into words. Follow the path, or read them below.
            </Reveal>
          </div>

          <nav className="projects__signposts" aria-label="Projects in this valley">
            {projects.map((p) => (
              <Signpost
                key={p.id}
                project={p}
                active={lit === p.id}
                onHover={setHovered}
                onSelect={setOpen}
              />
            ))}
          </nav>
        </SceneContent>
      </div>

      <div className="projects__entries" ref={entriesRef}>
        {projects.map((project, i) => {
          const Place = PLACES[project.id];
          return (
            <article
              key={project.id}
              data-project={project.id}
              className={`projects__entry ${i % 2 ? "projects__entry--flip" : ""}`}
            >
              <Reveal className="projects__entry-art">
                <Tilt>
                <div className="projects__vignette" aria-hidden="true">
                  <svg viewBox="0 0 300 268" preserveAspectRatio="xMidYMax meet" focusable="false">
                    <g transform="translate(14 14)">
                      <Place active={active === project.id} />
                    </g>
                  </svg>
                </div>
                </Tilt>
              </Reveal>

              <Reveal settle>
                <div className="paper projects__entry-copy">
                <p className="projects__entry-place annotation">{project.place}</p>
                <h3 className="projects__entry-name">{project.name}</h3>
                <p className="projects__entry-tagline">{project.tagline}</p>
                <p className="projects__entry-period tnum">{project.period}</p>
                <p className="projects__entry-role">{project.role}</p>
                <p className="projects__entry-desc">{project.description}</p>

                <dl className="projects__stats">
                  {project.stats.map((s) => (
                    <div key={s.label}>
                      <dt className="tnum">{s.value}</dt>
                      <dd>{s.label}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="projects__tags">
                  {project.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>

                <button type="button" className="btn btn-wood projects__open" onClick={() => setOpen(project.id)}>
                  Open the journal
                  <svg viewBox="0 0 18 14" width="16" height="13" aria-hidden="true" focusable="false">
                    <path d="M1 7 H 15 M10 2 L 15 7 L 10 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>

      <Gallery projects={moreProjects} onOpen={setOpen} />

      {openProject && (
        <ProjectJournal project={openProject} onClose={closeJournal} lenisRef={lenisRef} />
      )}
    </Scene>
  );
}
