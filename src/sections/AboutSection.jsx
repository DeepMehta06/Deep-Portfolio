import Scene, { SceneContent, SceneStage } from "../world/Scene.jsx";
import StudyRoom from "../scenes/StudyRoom.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import RevealHeading from "../components/shared/RevealHeading.jsx";
import { about, education, achievements } from "../data/profile.js";

/* A wax seal, drawn rather than set as an emoji or an icon-font glyph. */
function Seal({ tone = "var(--coral)" }) {
  return (
    <svg viewBox="0 0 34 34" width="30" height="30" aria-hidden="true" focusable="false">
      <path
        d="M17 1.5 l4 3.1 l5-0.6 l1.6 4.8 l4.2 2.8 l-1.8 4.7 l1.8 4.7 l-4.2 2.8 l-1.6 4.8 l-5-0.6 l-4 3.1 l-4-3.1 l-5 0.6 l-1.6-4.8 l-4.2-2.8 l1.8-4.7 l-1.8-4.7 l4.2-2.8 l1.6-4.8 l5 0.6 Z"
        fill={tone}
        opacity="0.92"
      />
      <circle cx="17" cy="17" r="9" fill="none" stroke="#fff6e8" strokeWidth="1.3" opacity="0.75" />
      <path d="M12.5 17.4 l3.2 3.2 l6-6.4" fill="none" stroke="#fff6e8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AboutSection() {
  return (
    <Scene id="about" label="About" className="about" travel={60}>
      <SceneStage>
        <StudyRoom />
      </SceneStage>

      <SceneContent className="about__content">
        <div className="about__col">
          <RevealHeading className="scene-heading about__heading">
            {about.heading}
          </RevealHeading>

          {about.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} className="scene-lede about__para" delay={0.08 * (i + 1)}>
              {p}
            </Reveal>
          ))}

          <Reveal className="about__pinned" settle>
            <div className="paper paper--tilt-l about__education">
              <span className="tape about__education-tape" aria-hidden="true" />
              <h3 className="about__card-title">Education</h3>
              <ul>
                {education.map((e) => (
                  <li key={e.label}>
                    <p className="about__edu-label">{e.label}</p>
                    <p className="about__edu-place">{e.place}</p>
                    <p className="about__edu-meta">
                      <span className="tnum">{e.detail}</span>
                      <span aria-hidden="true" className="about__edu-rule" />
                      <span className="tnum">{e.until}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="about__awards">
            <Reveal as="h3" className="about__card-title about__awards-title">
              Where it's been recognised
            </Reveal>
            <ul>
              {achievements.map((a, i) => (
                <Reveal as="li" key={a.title} settle delay={i * 0.09}>
                  <div className={`paper about__award ${i % 2 ? "paper--tilt-r" : "paper--tilt-l"}`}>
                    <Seal tone={i === 2 ? "var(--sage)" : "var(--coral)"} />
                    <div>
                      <p className="about__award-title">{a.title}</p>
                      <p className="about__award-detail">{a.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </SceneContent>
    </Scene>
  );
}
