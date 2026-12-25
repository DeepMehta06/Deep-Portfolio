import Scene, { SceneContent, SceneStage } from "../world/Scene.jsx";
import NightBalcony from "../scenes/NightBalcony.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import RevealHeading from "../components/shared/RevealHeading.jsx";
import LinkIcon from "../components/shared/LinkIcon.jsx";
import { contact, profile } from "../data/profile.js";
import { useWorld } from "../world/WorldProvider.jsx";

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
