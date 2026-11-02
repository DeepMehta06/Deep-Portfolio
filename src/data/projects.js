/*
  Project truth.

  The schema is wider than before (problem / architecture / build / result)
  but every sentence is the original copy regrouped — no metric has been
  changed and no capability has been added. `links` is deliberately empty
  where no verified URL exists; the UI says so rather than inventing one.
*/

export const projects = [
  {
    id: "pixie",
    name: "Pixie",
    tagline: "RAG chatbot for Indian insurance consumers",
    period: "Mar – Apr 2026",
    place: "The reading room",
    description:
      "A hybrid retrieval pipeline over IRDAI regulatory documents — BM25 and dense retrieval fused with reciprocal rank fusion, cross-encoder reranking, and PageRank citation expansion. A self-evaluation loop with entity grounding cuts irrelevant context before it reaches the model.",
    problem:
      "Indian insurance policy is governed by IRDAI documents that almost nobody outside the industry reads. Asking a plain language model about them produces fluent answers with no grounding — the failure mode that matters most when someone is deciding on a policy.",
    architecture: [
      "BM25 and dense retrieval run in parallel, fused with reciprocal rank fusion",
      "Cross-encoder reranking over the fused candidate set",
      "PageRank citation expansion across the document graph",
      "Self-evaluation loop with entity grounding, filtering context before generation",
    ],
    build:
      "The self-evaluation stage is the part that does the work: it scores retrieved passages for entity overlap with the question and drops the ones that would only add noise, so the generator sees a smaller, better-grounded context window.",
    stats: [
      { value: "+40%", label: "answer precision" },
      { value: "13", label: "languages synthesized" },
      { value: "<200ms", label: "to first token" },
    ],
    tags: ["RAG", "BM25 + dense retrieval", "Reciprocal rank fusion", "Cross-encoder reranking", "Groq Llama 3.3-70B"],
    links: [],
    swatch: "from-sky to-sky-deep",
  },
  {
    id: "aarogya-sampark",
    name: "Aarogya Sampark",
    tagline: "Offline clinical support for rural health workers",
    period: "Apr 2026 — AIRAVAT 3.0 Hackathon",
    place: "The village clinic",
    description:
      "An offline-first PWA with a two-stage inference pipeline: ONNX Runtime Web for on-device inference when there's no connection, Llama-2-70B for richer synthesis when there is. Three WHO-grounded clinical agents run across six regional languages.",
    problem:
      "A health worker in a village with no signal still has to make a triage decision. Any tool that assumes a connection is useless exactly when it is needed most.",
    architecture: [
      "Offline-first PWA, installable and usable with no connection",
      "ONNX Runtime Web for on-device inference in the offline path",
      "Llama-2-70B for richer synthesis when a connection is available",
      "Three WHO-grounded clinical agents across six regional languages",
    ],
    build:
      "The two-stage pipeline degrades instead of failing: the same question routes to on-device inference or to the larger model depending on connectivity, and the worker sees an answer either way.",
    stats: [
      { value: "3", label: "clinical agents" },
      { value: "6", label: "regional languages" },
      { value: "~8 min", label: "faster triage" },
    ],
    tags: ["ONNX Runtime Web", "Llama-2-70B", "Offline-first PWA", "WHO-grounded agents"],
    links: [],
    swatch: "from-sage to-sky-deep",
  },
  {
    id: "krushiunnati",
    name: "KrushiUnnati",
    tagline: "Smart agriculture platform",
    period: "Jan 2026 — Track Winner, Quasar 4.0 National Hackathon",
    place: "The farm",
    description:
      "Scikit-learn pipelines for crop yield classification feeding real-time soil analytics to farmers, paired with a decentralized marketplace that cuts out two layers of intermediaries between farmer and buyer.",
    problem:
      "A farmer's yield decision and their selling price are set by people other than the farmer. Both halves of that are addressable with software, and neither is useful without the other.",
    architecture: [
      "Scikit-learn pipelines for crop yield classification",
      "Real-time soil analytics surfaced back to the farmer",
      "Decentralized marketplace removing two intermediary layers",
      "React.js front end on a Node.js service layer",
    ],
    build:
      "Won the Smart Agriculture track at Quasar 4.0 against 100+ teams. The marketplace is the half that changes the economics; the model is the half that makes the advice worth acting on.",
    stats: [
      { value: "94%", label: "yield classification accuracy" },
      { value: "150+", label: "farmers served" },
      { value: "-25%", label: "supply chain overhead" },
    ],
    tags: ["Scikit-learn", "React.js", "Node.js", "Decentralized marketplace"],
    links: [],
    swatch: "from-peach to-coral",
  },
];
