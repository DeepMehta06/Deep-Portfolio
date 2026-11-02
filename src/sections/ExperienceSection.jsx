import Scene, { SceneContent, SceneStage } from "../world/Scene.jsx";
import SunsetStudio from "../scenes/SunsetStudio.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import { research, training } from "../data/experience.js";

/* The pipeline drawn as one continuous run rather than five cards. */
function Pipeline({ steps }) {
  return (
    <ol className="pipeline">
      {steps.map((s, i) => (
        <li key={s.step} className="pipeline__step">
          <span className="pipeline__marker" aria-hidden="true">
            <svg viewBox="0 0 18 18" width="16" height="16" focusable="false">
              <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="9" cy="9" r="2.4" fill="currentColor" />
            </svg>
          </span>
          <div>
            <p className="pipeline__name">{s.step}</p>
            <p className="pipeline__detail">{s.detail}</p>
          </div>
          {i < steps.length - 1 && <span className="pipeline__rule" aria-hidden="true" />}
        </li>
      ))}
    </ol>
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
          <Reveal as="h2" className="scene-heading experience__heading">
            {research.heading}
          </Reveal>

          <Reveal className="paper experience__post" settle delay={0.06}>
            <span className="tape experience__post-tape" aria-hidden="true" />
            <div className="experience__post-head">
              <h3 className="experience__role">{research.role}</h3>
              <p className="experience__org">{research.org}</p>
              <p className="experience__period tnum">{research.period}</p>
            </div>
            <p className="experience__summary">{research.summary}</p>

            <h4 className="experience__subhead">The pipeline, in order</h4>
            <Pipeline steps={research.pipeline} />

            <h4 className="experience__subhead">Methods it rests on</h4>
            <ul className="experience__methods">
              {research.methods.map((m) => (
                <li key={m} className="chip">
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="experience__training" delay={0.06}>
            <h3 className="experience__subhead experience__subhead--major">Research training</h3>
            <ul>
              {training.map((t) => (
                <li key={t.org}>
                  <p className="experience__training-org">{t.org}</p>
                  <p className="experience__training-items">{t.items.join(" · ")}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </SceneContent>
    </Scene>
  );
}
