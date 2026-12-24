import { useCallback, useEffect, useState } from "react";
import Scene from "../world/Scene.jsx";
import ProjectJournal from "../components/projects/ProjectJournal.jsx";
import VillageWalk from "../components/projects/VillageWalk.jsx";
import Gallery from "../components/projects/Gallery.jsx";
import { projects, moreProjects } from "../data/projects.js";
import { useWorld } from "../world/WorldProvider.jsx";

export default function ProjectsSection() {
  const { lenisRef } = useWorld();
  const [open, setOpen] = useState(null);
  // An open journal is its own history entry, so a phone's back button closes
  // it rather than leaving the site. Closing by hand goes back the same way.
  const openJournal = useCallback((id) => {
    window.history.pushState({ ...window.history.state, journal: id }, "");
    setOpen(id);
  }, []);
  const closeJournal = useCallback(() => {
    if (window.history.state?.journal) window.history.back();
    else setOpen(null);
  }, []);
  useEffect(() => {
    const sync = (event) => setOpen(event.state?.journal ?? null);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const openProject = [...projects, ...moreProjects].find((p) => p.id === open) ?? null;

  return (
    <Scene id="projects" label="Projects" className="projects" travel={48}>
      <VillageWalk projects={projects} onOpen={openJournal} />
      <Gallery projects={moreProjects} onOpen={openJournal} />

      {openProject && (
        <ProjectJournal project={openProject} onClose={closeJournal} lenisRef={lenisRef} />
      )}
    </Scene>
  );
}
