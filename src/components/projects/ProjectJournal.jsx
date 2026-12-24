import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { PLACES } from "../../scenes/places.jsx";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * A project opened up — a journal spread rather than a page of its own, so
 * the reader never leaves the village.
 */
export default function ProjectJournal({ project, onClose, lenisRef }) {
  const panelRef = useRef(null);
  const returnTo = useRef(null);

  useEffect(() => {
    returnTo.current = document.activeElement;
    const lenis = lenisRef?.current;
    lenis?.stop();
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    panel?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = "";
      lenis?.start();
      returnTo.current?.focus?.();
    };
  }, [onClose, lenisRef]);

  if (!project) return null;
  const Place = PLACES[project.id];
  const titleId = `journal-${project.id}-title`;

  return createPortal(
    <div
      className="journal-backdrop"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="journal"
        // page scrolling is paused while this is open; its own must not be
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        ref={panelRef}
      >
        <button type="button" className="journal__close" onClick={onClose}>
          <span className="sr-only">Close {project.name}</span>
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false">
            <path d="M2 2 L14 14 M14 2 L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <div className="journal__body">
          <header className="journal__head">
            <p className="journal__place annotation">{project.place}</p>
            <h2 id={titleId} className="journal__title">
              {project.name}
            </h2>
            <p className="journal__tagline">{project.tagline}</p>
            <p className="journal__period tnum">{project.period}</p>
            {project.role && <p className="journal__period">{project.role}</p>}
          </header>

          {Place && (
            <div className="journal__art" aria-hidden="true">
              <svg viewBox="-12 0 300 260" preserveAspectRatio="xMidYMax meet" focusable="false">
                <g transform="translate(10 10)">
                  <Place active />
                </g>
              </svg>
            </div>
          )}

          <div className="journal__cols">
            <section className="journal__block">
              <h3>What it's for</h3>
              <p>{project.problem}</p>
            </section>

            <section className="journal__block">
              <h3>How it's put together</h3>
              <ul className="journal__arch">
                {project.architecture.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </section>

            <section className="journal__block">
              <h3>The part that does the work</h3>
              <p>{project.build}</p>
            </section>
          </div>

          {project.stats.length > 0 && (
            <section className="journal__block journal__results">
              <h3>Where it got to</h3>
              <dl className="journal__stats">
                {project.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="tnum">{s.value}</dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <footer className="journal__foot">
            <ul className="journal__tags">
              {project.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>

            {project.links.length > 0 ? (
              <ul className="journal__links">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a className="btn btn-wood" href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="journal__nolink annotation">
                No public repository or demo for this one yet.
              </p>
            )}
          </footer>
        </div>
      </div>
    </div>,
    document.body
  );
}
