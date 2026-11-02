import { useState } from "react";
import Scene, { SceneContent, SceneStage } from "../world/Scene.jsx";
import Workshop from "../scenes/Workshop.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import { skillStations } from "../data/skills.js";
import DeskRobotMount from "../components/three/DeskRobotMount.jsx";
import RobotStill from "../components/three/RobotStill.jsx";

export default function SkillsSection() {
  const [active, setActive] = useState(null);

  return (
    <Scene id="skills" label="Skills" className="skills" travel={55}>
      <SceneStage className="skills__stage" lightX="26%" lightY="30%">
        <Workshop active={active} />
        {/* The one 3D object on the page, standing on the far end of the
            bench. Falls back to the painted robot everywhere it should. */}
        <DeskRobotMount className="skills__robot" fallback={<RobotStill />} />
      </SceneStage>

      <SceneContent className="skills__content">
        <Reveal as="h2" className="scene-heading skills__heading">
          Everything on the bench, and what it's for.
        </Reveal>
        <Reveal as="p" className="scene-lede skills__lede" delay={0.08}>
          Six working areas. Point at one and the tool it belongs to lights up across the room.
        </Reveal>

        <ul className="skills__list">
          {skillStations.map((s, i) => (
            <Reveal
              as="li"
              key={s.id}
              delay={0.04 * i}
              settle
              className={`paper skills__station ${i % 2 ? "paper--tilt-r" : "paper--tilt-l"} ${
                active === s.station ? "is-active" : ""
              }`}
              onMouseEnter={() => setActive(s.station)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(s.station)}
              onBlur={() => setActive(null)}
              tabIndex={0}
            >
              <h3 className="skills__station-title">{s.title}</h3>
              <p className="skills__station-note">{s.note}</p>
              <ul className="skills__items">
                {s.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </SceneContent>
    </Scene>
  );
}
