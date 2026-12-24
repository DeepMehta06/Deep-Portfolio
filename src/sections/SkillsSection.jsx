import { useCallback, useEffect, useRef } from "react";
import Scene, { SceneContent, SceneStage } from "../world/Scene.jsx";
import Workshop from "../scenes/Workshop.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import RevealHeading from "../components/shared/RevealHeading.jsx";
import { skillStations } from "../data/skills.js";
import DeskRobotMount from "../components/three/DeskRobotMount.jsx";
import RobotStill from "../components/three/RobotStill.jsx";

export default function SkillsSection() {
  const list = useRef(null);
  const waiting = useRef(0);

  // Lit directly on the DOM, and only once the pointer rests on a card: cards
  // sliding under a still pointer during a scroll must not touch the room.
  const light = useCallback((station, wait = 0) => {
    clearTimeout(waiting.current);
    waiting.current = setTimeout(() => {
      list.current?.closest("section").querySelectorAll("[data-station]").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.station === station);
      });
    }, wait);
  }, []);
  useEffect(() => () => clearTimeout(waiting.current), []);

  return (
    <Scene id="skills" label="Skills" className="skills" travel={55}>
      <SceneStage className="skills__stage" lightX="26%" lightY="30%">
        <Workshop />
        {/* The one 3D object on the page, standing on the far end of the
            bench. Falls back to the painted robot everywhere it should. */}
        <DeskRobotMount className="skills__robot" fallback={<RobotStill />} />
      </SceneStage>

      <SceneContent className="skills__content">
        <RevealHeading className="scene-heading skills__heading">
          Everything on the bench, and what it's for.
        </RevealHeading>
        <Reveal as="p" className="scene-lede skills__lede" delay={0.08}>
          Four working areas. Point at one and the tool it belongs to lights up across the room.
        </Reveal>

        <ul ref={list} className="skills__list">
          {skillStations.map((s, i) => (
            <Reveal as="li" key={s.id} settle>
              <div
                className={`paper skills__station ${i % 2 ? "paper--tilt-r" : "paper--tilt-l"}`}
                data-station={s.station}
                onMouseEnter={() => light(s.station, 140)}
                onMouseLeave={() => light(null, 80)}
                onFocus={() => light(s.station)}
                onBlur={() => light(null)}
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
              </div>
            </Reveal>
          ))}
        </ul>
      </SceneContent>
    </Scene>
  );
}
