import { Fragment } from "react";
import Scene, { SceneContent, SceneStage } from "../world/Scene.jsx";
import ReadingCorner from "../scenes/ReadingCorner.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import RevealHeading from "../components/shared/RevealHeading.jsx";
import { entries, emptyState, FILTER_THRESHOLD } from "../data/writing.js";
import { useWorld } from "../world/WorldProvider.jsx";
import { profile } from "../data/profile.js";

const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function Entry({ post }) {
  return (
    <article className="paper writing__entry">
      <p className="writing__meta">
        <time dateTime={post.date} className="tnum">
          {post.when ?? fmt(post.date)}
        </time>
        {post.category && <span className="writing__category">{post.category}</span>}
      </p>
      <h3 className="writing__entry-title">{post.title}</h3>
      {post.venue && <p className="writing__venue">{post.venue}</p>}
      {post.authors && (
        <p className="writing__authors">
          {post.authors.map((name, i) => (
            <Fragment key={name}>
              {i > 0 && ", "}
              {name === profile.name ? <strong>{name}</strong> : name}
            </Fragment>
          ))}
        </p>
      )}
      <p className="writing__summary">{post.summary}</p>
      {post.points && (
        <ul className="writing__points">
          {post.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      <div className="writing__links">
        {post.links.map((l, i) => (
          <a
            key={l.href}
            className={`btn ${i ? "btn-git" : "btn-wood"}`}
            href={l.href}
            {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
          >
            {l.label}
          </a>
        ))}
      </div>
    </article>
  );
}

export default function WritingSection() {
  const { scrollTo } = useWorld();
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  const showFilters = sorted.length >= FILTER_THRESHOLD;

  return (
    <Scene id="writing" label="Writing" className="writing" travel={55}>
      <SceneStage lightX="64%" lightY="58%">
        <ReadingCorner />
      </SceneStage>

      <SceneContent className="writing__content">
        <div className="writing__col">
          <RevealHeading className="scene-heading writing__heading">
            {sorted.length ? "On the shelf." : emptyState.heading}
          </RevealHeading>

          {sorted.length === 0 ? (
            <Reveal settle>
              <div className="paper paper--tilt-l writing__empty">
              <span className="tape writing__empty-tape" aria-hidden="true" />
              <p className="writing__empty-body">{emptyState.body}</p>
              <p className="writing__empty-nudge annotation">{emptyState.nudge}</p>
              <div className="writing__empty-actions">
                <button type="button" className="btn btn-wood" onClick={() => scrollTo("projects")}>
                  Read the projects instead
                </button>
              </div>
              </div>
            </Reveal>
          ) : (
            <>
              {showFilters && (
                <nav className="writing__filters" aria-label="Filter writing by category">
                  {[...new Set(sorted.map((p) => p.category))].map((c) => (
                    <button key={c} type="button" className="chip">
                      {c}
                    </button>
                  ))}
                </nav>
              )}
              <div className="writing__list">
                {sorted.map((post) => (
                  <Reveal key={post.slug} settle>
                    <Entry post={post} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </SceneContent>
    </Scene>
  );
}
