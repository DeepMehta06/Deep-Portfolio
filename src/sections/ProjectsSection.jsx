import { useCallback, useState } from "react";
import Scene from "../world/Scene.jsx";
import ProjectJournal from "../components/projects/ProjectJournal.jsx";
import VillageWalk from "../components/projects/VillageWalk.jsx";
import Gallery from "../components/projects/Gallery.jsx";
import { projects, moreProjects } from "../data/projects.js";
import { useWorld } from "../world/WorldProvider.jsx";

export default function ProjectsSection() {
  const { lenisRef } = useWorld();
  const [open, setOpen] = useState(null);
  const closeJournal = useCallback(() => setOpen(null), []);
  const openProject = [...projects, ...moreProjects].find((p) => p.id === open) ?? null;

  return (
    <Scene id="projects" label="Projects" className="projects" travel={48}>
      <VillageWalk projects={projects} onOpen={setOpen} />
      <Gallery projects={moreProjects} onOpen={setOpen} />

      {openProject && (
        <ProjectJournal project={openProject} onClose={closeJournal} lenisRef={lenisRef} />
      )}
    </Scene>
  );
}
