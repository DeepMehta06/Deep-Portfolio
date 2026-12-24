/*
  The four skill groups exactly as the December 2026 resume lists them.

  `station` names the object in the workshop that stands for the group, so
  the illustration and the list never drift apart.
*/

export const skillStations = [
  {
    id: "languages",
    station: "notebook",
    title: "Languages",
    note: "What everything else is written in.",
    items: ["Python", "C++", "TypeScript", "JavaScript", "SQL"],
  },
  {
    id: "ml",
    station: "bench",
    title: "AI & machine learning",
    note: "Training models, then testing them on a split that can't flatter them.",
    items: ["PyTorch", "Transformers", "RAG", "CNN", "Causal inference", "Object detection"],
  },
  {
    id: "frameworks",
    station: "monitor",
    title: "Frameworks",
    note: "What the services and interfaces are built with.",
    items: ["FastAPI", "Django REST", "Spring Boot", "React.js", "Next.js", "Atlassian Forge"],
  },
  {
    id: "tools",
    station: "rack",
    title: "Tools & infrastructure",
    note: "The parts that have to stay up.",
    items: ["Docker", "Azure", "PostgreSQL", "MySQL", "SQLite", "Git", "pytest"],
  },
];
