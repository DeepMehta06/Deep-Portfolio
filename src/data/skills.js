/*
  Every entry below appears somewhere else in this repository — the About
  stack list, a project's tag list, or the research method list. Nothing has
  been added to round a group out.

  `station` names the object in the workshop that stands for the group, so
  the illustration and the list never drift apart.
*/

export const skillStations = [
  {
    id: "languages",
    station: "notebook",
    title: "Languages",
    note: "What everything else is written in.",
    items: ["Python", "C++"],
  },
  {
    id: "models",
    station: "bench",
    title: "Modelling",
    note: "Training, and getting a model small enough to run where it's needed.",
    items: ["PyTorch", "Scikit-learn", "ONNX Runtime Web"],
  },
  {
    id: "retrieval",
    station: "catalogue",
    title: "Retrieval & LLM systems",
    note: "Finding the right passage before asking a model anything.",
    items: [
      "BM25 + dense retrieval",
      "Reciprocal rank fusion",
      "Cross-encoder reranking",
      "Groq Llama 3.3-70B",
      "Llama-2-70B",
    ],
  },
  {
    id: "causal",
    station: "instruments",
    title: "Causal & statistical methods",
    note: "Telling a real signal from a coincidence in noisy data.",
    items: [
      "PCMCI+",
      "Granger causality",
      "Transfer Entropy",
      "EOF analysis",
      "Bootstrap resampling",
      "Benjamini–Hochberg FDR correction",
    ],
  },
  {
    id: "services",
    station: "rack",
    title: "Services & data",
    note: "The parts that have to stay up.",
    items: ["FastAPI", "Node.js", "PostgreSQL", "MongoDB", "Docker"],
  },
  {
    id: "interfaces",
    station: "monitor",
    title: "Interfaces",
    note: "Where the work meets whoever has to use it.",
    items: ["React.js", "Next.js"],
  },
];
