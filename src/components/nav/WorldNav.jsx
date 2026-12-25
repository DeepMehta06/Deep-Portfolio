import { useEffect, useRef, useState } from "react";
import { SECTIONS, useWorld } from "../../world/WorldProvider.jsx";
import { useSound } from "../../audio/AudioProvider.jsx";
import LinkIcon from "../shared/LinkIcon.jsx";
import { contact, profile } from "../../data/profile.js";

const PROFILES = ["github", "linkedin"].map((id) => contact.links.find((l) => l.id === id));

function SoundIcon({ on }) {
  return (
    <svg viewBox="0 0 22 20" width="21" height="19" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8 H6.5 L11.5 4 V16 L6.5 12 H3 Z" />
      {on ? (
        <>
          <path className="sound-wave sound-wave--1" d="M14.6 7.6 C16 9 16 11 14.6 12.4" />
          <path className="sound-wave sound-wave--2" d="M17.2 5.2 C19.9 7.8 19.9 12.2 17.2 14.8" />
        </>
      ) : (
        <path d="M15 7.5 L20 12.5 M20 7.5 L15 12.5" />
      )}
    </svg>
  );
}

export default function WorldNav() {
  const { activeId, scrollTo } = useWorld();
  const { on, toggle } = useSound();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);
  const pillRef = useRef(null);
  const [mark, setMark] = useState(null);

  // One highlight that slides between links, instead of each link owning one.
  useEffect(() => {
    const place = () => {
      const link = pillRef.current?.querySelector('[aria-current="true"]');
      if (link?.offsetWidth) setMark({ x: link.offsetLeft, w: link.offsetWidth });
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeId]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        !toggleRef.current?.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  const go = (id) => {
    scrollTo(id);
    setOpen(false);
  };

  return (
    <header className="world-nav">
      <a
        className="world-nav__brand"
        href="/"
        onClick={(e) => {
          e.preventDefault();
          scrollTo("home");
        }}
      >
        <span className="font-display">Deep Mehta</span>
      </a>

      <div className="world-nav__right">
        <nav ref={pillRef} className="world-nav__pill" aria-label="Sections of this page">
          {mark && (
            <span
              className="world-nav__mark"
              aria-hidden="true"
              style={{ width: mark.w, transform: `translateX(${mark.x}px)` }}
            />
          )}
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={s.id === "home" ? "/" : `/#${s.id}`}
                  aria-current={activeId === s.id ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(s.id);
                  }}
                >
                  {s.nav}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {PROFILES.map((l) => (
          <a key={l.id} className="world-nav__round" href={l.href} target="_blank" rel="noreferrer" title={l.label}>
            <LinkIcon id={l.id} />
            <span className="sr-only">{l.label} profile, opens in a new tab</span>
          </a>
        ))}

        <a
          className="world-nav__round world-nav__resume"
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          title="Résumé"
        >
          <LinkIcon id="resume" />
          <span className="world-nav__resume-label">Résumé</span>
        </a>

        <button
          type="button"
          className={`world-nav__round world-nav__sound ${on ? "is-on" : ""}`}
          aria-pressed={on}
          onClick={toggle}
        >
          <span className="sr-only">Soundtrack</span>
          <SoundIcon on={on} />
        </button>

        <button
          ref={toggleRef}
          type="button"
          className="world-nav__round world-nav__toggle"
          aria-expanded={open}
          aria-controls="world-nav-panel"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 22 16" width="22" height="16" aria-hidden="true" focusable="false">
            <path
              d={open ? "M3 2 L19 14 M19 2 L3 14" : "M2 3 H20 M2 8 H20 M2 13 H14"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </button>
      </div>

      <div
        id="world-nav-panel"
        ref={panelRef}
        className={`world-nav__panel ${open ? "is-open" : ""}`}
        hidden={!open}
        data-lenis-prevent
      >
        <ul>
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={s.id === "home" ? "/" : `/#${s.id}`}
                aria-current={activeId === s.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(s.id);
                }}
              >
                {s.label}
              </a>
            </li>
          ))}
          <li className="world-nav__panel-resume">
            <a href={profile.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              Résumé (PDF)
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
