import { Fragment, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Scene, { SceneContent, SceneStage } from "../world/Scene.jsx";
import SunsetStudio from "../scenes/SunsetStudio.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import RevealHeading from "../components/shared/RevealHeading.jsx";
import { experienceHeading, publications, roles, training } from "../data/experience.js";
import { profile } from "../data/profile.js";
import useReducedMotion from "../hooks/useReducedMotion.js";

gsap.registerPlugin(ScrollTrigger);

/* One continuous run: the thread draws itself down the stages as you scroll,
   and each stage lights when the thread reaches it. */
function Pipeline({ steps }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const scrub = { trigger: ref.current, start: "top 78%", end: "bottom 52%", scrub: 0.4 };
      gsap.fromTo(".pipeline__thread i", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scrub });
      gsap.utils.toArray(".pipeline__step").forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 66%",
          onEnter: () => step.classList.add("is-lit"),
          onLeaveBack: () => step.classList.remove("is-lit"),
        });
      });
    },
    { scope: ref, dependencies: [reduced] }
  );

  return (
    <div ref={ref} className={`pipeline-wrap ${reduced ? "is-still" : ""}`}>
      <span className="pipeline__thread" aria-hidden="true">
        <i />
      </span>
      <ol className="pipeline">
        {steps.map((s) => (
          <li key={s.step} className="pipeline__step">
            <span className="pipeline__marker" aria-hidden="true" />
            <div>
              <p className="pipeline__name">{s.step}</p>
              <p className="pipeline__detail">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Publication({ paper }) {
  return (
    <Reveal settle className="experience__post-wrap">
      <article className="paper experience__post">
        <span className="tape experience__post-tape" aria-hidden="true" />
        <h3 className="experience__role experience__paper-title">{paper.title}</h3>
        <p className="experience__org">{paper.venue}</p>
        <p className="experience__period tnum">{paper.issue}</p>
        <p className="experience__authors">
          {paper.authors.map((name, i) => (
            <Fragment key={name}>
              {i > 0 && ", "}
              {name === profile.name ? <strong>{name}</strong> : name}
            </Fragment>
          ))}
        </p>
        <p className="experience__summary">{paper.summary}</p>
        <p className="experience__summary">{paper.result}</p>
        <div className="experience__paper-links">
          {paper.links.map((l) => (
            <a key={l.href} className="btn btn-git" href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function Role({ role, flip }) {
  return (
    <Reveal settle className="experience__post-wrap">
      <article className={`paper experience__post ${flip ? "paper--tilt-r" : ""}`}>
        <span className={`tape ${flip ? "experience__figure-tape" : "experience__post-tape"}`} aria-hidden="true" />
        <h3 className="experience__role">{role.role}</h3>
        <p className="experience__org">{role.org}</p>
        <p className="experience__period tnum">{role.period}</p>

        {role.work.map((w) => (
          <div key={w.title} className="experience__work">
            <h4 className="experience__subhead">{w.title}</h4>
            <p className="experience__summary">{w.text}</p>
          </div>
        ))}

        {role.pipeline && (
          <>
            <h4 className="experience__subhead">{role.pipelineTitle}</h4>
            <Pipeline steps={role.pipeline} />
          </>
        )}

        <h4 className="experience__subhead">{role.tagsTitle}</h4>
        <ul className="experience__methods">
          {role.tags.map((m) => (
            <li key={m} className="chip">
              {m}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

export default function ExperienceSection() {
  return (
    <Scene id="experience" label="Experience and research" className="experience" travel={60}>
      <SceneStage lightX="74%" lightY="40%">
        <SunsetStudio />
      </SceneStage>

      <SceneContent className="experience__content">
        <div className="experience__col">
          <RevealHeading className="scene-heading experience__heading">{experienceHeading}</RevealHeading>

          {publications.map((p) => (
            <Publication key={p.id} paper={p} />
          ))}

          {roles.map((r, i) => (
            <Role key={r.id} role={r} flip={i % 2 === 1} />
          ))}

          <Reveal className="experience__training">
            <h3 className="experience__subhead experience__subhead--major">Courses and certifications</h3>
            <ul>
              {training.map((t) => (
                <li key={t.org}>
                  <p className="experience__training-org">{t.org}</p>
                  <p className="experience__training-items">{t.items.join(", ")}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </SceneContent>
    </Scene>
  );
}
