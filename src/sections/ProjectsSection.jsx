import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Scene, { SceneArt, SceneContent } from "../world/Scene.jsx";
import Village from "../scenes/Village.jsx";
import { PLACES } from "../scenes/places.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import ProjectJournal from "../components/projects/ProjectJournal.jsx";
import { projects } from "../data/projects.js";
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

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".projects__map-copy > *", {
        opacity: 0,
        y: 22,
        filter: "blur(8px)",
        duration: 1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".projects__map", start: "top 55%", once: true },
      });
    },
    { dependencies: [reduced] }
  );

  const lit = hovered ?? active;
  const openProject = projects.find((p) => p.id === open) ?? null;

  return (
    <Scene id="projects" label="Projects" className="projects" travel={48}>
      <div className="projects__map">
        <SceneArt className="projects__panorama">
          <Village active={lit} onSelect={(id) => setOpen(id)} />
          <span className="scene__shade" />
          <span className="scene__light" />
          <span className="scene__goldwash" />
          <span className="scene__vignette" />
          <span className="scene__grain" />
        </SceneArt>

        <SceneContent className="projects__map-content">
          <div className="projects__map-copy">
            <h2 className="scene-heading projects__heading">Three places I built something real.</h2>
            <p className="scene-lede projects__lede">
              A retrieval system for people reading insurance policy, a clinical tool that works
              with no signal, and a farm platform that changes who sets the price. Follow the path,
              or read them below.
            </p>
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
              <Reveal className="projects__entry-art" settle>
                <div className="projects__vignette" aria-hidden="true">
                  <svg viewBox="0 0 300 268" preserveAspectRatio="xMidYMax meet" focusable="false">
                    <g transform="translate(14 14)">
                      <Place active={active === project.id} />
                    </g>
                  </svg>
                </div>
              </Reveal>

              <Reveal className="paper projects__entry-copy" settle delay={0.06}>
                <p className="projects__entry-place annotation">{project.place}</p>
                <h3 className="projects__entry-name">{project.name}</h3>
                <p className="projects__entry-tagline">{project.tagline}</p>
                <p className="projects__entry-period tnum">{project.period}</p>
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
              </Reveal>
            </article>
          );
        })}
      </div>

      {openProject && (
        <ProjectJournal project={openProject} onClose={() => setOpen(null)} lenisRef={lenisRef} />
      )}
    </Scene>
  );
}
