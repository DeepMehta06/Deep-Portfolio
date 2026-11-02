import { useEffect, useRef, useState } from "react";
import { SECTIONS, useWorld } from "../../world/WorldProvider.jsx";

/* A small dial that shows where in the day the reader currently is. */
function DayDial({ progress }) {
  const angle = -170 + progress * 160;
  const night = progress > 0.74;
  return (
    <span className="day-dial" aria-hidden="true">
      <svg viewBox="0 0 34 20" width="34" height="20" focusable="false">
        <path d="M2 18 A 15 15 0 0 1 32 18" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" strokeLinecap="round" />
        <g transform={`rotate(${angle} 17 18)`}>
          <circle cx="17" cy="3.5" r={night ? 3 : 3.4} fill={night ? "#e8e2cf" : "var(--coral)"} />
          {night && <circle cx="18.6" cy="2.4" r="2.6" fill="var(--cream)" />}
        </g>
      </svg>
    </span>
  );
}

export default function WorldNav() {
  const { activeId, scrollTo, progressRef } = useWorld();
  const [open, setOpen] = useState(false);
  const [dial, setDial] = useState(0);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  // The dial only needs a few steps, so it samples rather than tracking
  // every frame.
  useEffect(() => {
    const id = setInterval(() => setDial(progressRef.current), 180);
    return () => clearInterval(id);
  }, [progressRef]);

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
        <DayDial progress={dial} />
      </a>

      <nav className="world-nav__pill" aria-label="Sections of this page">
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

      <button
        ref={toggleRef}
        type="button"
        className="world-nav__toggle"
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

      <div
        id="world-nav-panel"
        ref={panelRef}
        className={`world-nav__panel ${open ? "is-open" : ""}`}
        hidden={!open}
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
        </ul>
      </div>
    </header>
  );
}
