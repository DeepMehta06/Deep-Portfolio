import Scene, { SceneContent, SceneStage } from "../world/Scene.jsx";
import NightBalcony from "../scenes/NightBalcony.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import RevealHeading from "../components/shared/RevealHeading.jsx";
import { contact, profile } from "../data/profile.js";
import { useWorld } from "../world/WorldProvider.jsx";

const ICONS = {
  email: (
    <>
      <rect x="1.5" y="3.5" width="17" height="13" rx="2.5" />
      <path d="M2.5 5.5 L10 11.5 L17.5 5.5" />
    </>
  ),
  linkedin: (
    <>
      <rect x="1.5" y="1.5" width="17" height="17" rx="3" />
      <path d="M5.6 8.4 V14.4 M5.6 5.6 V5.7" />
      <path d="M9.4 14.4 V8.4 M9.4 10.8 C 9.4 9.1 10.6 8.2 11.9 8.2 C 13.2 8.2 14.2 9 14.2 10.9 V14.4" />
    </>
  ),
  github: (
    <path d="M10 1.6 A 8.4 8.4 0 0 0 7.3 18 c0.4 0.1 0.6-0.2 0.6-0.4v-1.5c-2.3 0.5-2.8-1.1-2.8-1.1-0.4-1-0.9-1.2-0.9-1.2-0.8-0.5 0.1-0.5 0.1-0.5 0.8 0.1 1.3 0.9 1.3 0.9 0.7 1.3 1.9 0.9 2.4 0.7 0.1-0.5 0.3-0.9 0.5-1.1-1.8-0.2-3.8-0.9-3.8-4.1 0-0.9 0.3-1.7 0.9-2.3-0.1-0.2-0.4-1 0.1-2.2 0 0 0.7-0.2 2.3 0.9a7.9 7.9 0 0 1 4.2 0c1.6-1.1 2.3-0.9 2.3-0.9 0.5 1.2 0.2 2 0.1 2.2 0.6 0.6 0.9 1.4 0.9 2.3 0 3.2-2 3.9-3.8 4.1 0.3 0.3 0.6 0.8 0.6 1.6v2.4c0 0.2 0.2 0.5 0.6 0.4A8.4 8.4 0 0 0 10 1.6Z" />
  ),
};

function LinkIcon({ id }) {
  const stroked = id !== "github";
  return (
    <svg
      viewBox="0 0 20 20"
      width="19"
      height="19"
      aria-hidden="true"
      focusable="false"
      fill={stroked ? "none" : "currentColor"}
      stroke={stroked ? "currentColor" : "none"}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[id]}
    </svg>
  );
}

export default function ContactSection() {
  const { scrollTo } = useWorld();

  return (
    <Scene id="contact" label="Contact" className="contact" tone="dark" travel={48}>
      <SceneStage lightX="50%" lightY="86%">
        <NightBalcony />
      </SceneStage>

      <SceneContent className="contact__content">
        <div className="contact__col">
          <RevealHeading className="scene-heading contact__heading">
            {contact.heading}
          </RevealHeading>
          <Reveal as="p" className="scene-lede contact__blurb" delay={0.08}>
            {contact.blurb}
          </Reveal>

          <Reveal className="contact__links" delay={0.1}>
            <ul>
              {contact.links.map((l) => (
                <li key={l.id}>
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noreferrer" : undefined}
                    className="contact__link"
                  >
                    <span className="contact__link-icon">
                      <LinkIcon id={l.id} />
                    </span>
                    <span className="contact__link-text">
                      <span className="contact__link-label">{l.label}</span>
                      <span className="contact__link-value">{l.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="contact__actions" delay={0.12}>
            <a className="btn btn-wood" href={profile.resume} target="_blank" rel="noreferrer">
              Read my résumé
            </a>
            <button type="button" className="contact__back" onClick={() => scrollTo("home")}>
              <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" focusable="false">
                <circle cx="10" cy="10" r="4" fill="currentColor" />
                <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M10 1.6 V3.4 M10 16.6 V18.4 M1.6 10 H3.4 M16.6 10 H18.4" />
                  <path d="M4.1 4.1 L5.4 5.4 M14.6 14.6 L15.9 15.9 M15.9 4.1 L14.6 5.4 M5.4 14.6 L4.1 15.9" />
                </g>
              </svg>
              Back to the morning
            </button>
          </Reveal>
        </div>
      </SceneContent>
    </Scene>
  );
}
