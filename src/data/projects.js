/*
  Project truth.

  `projects` are the three featured on the December 2026 resume and each has
  a building in the village. `moreProjects` fill the gallery further along.
  Figures come from the resume or the repository's own README; a project
  without a verified figure carries none.
*/

export const projects = [
  {
    id: "archlens",
    name: "ArchLens",
    tagline: "Evidence-backed scope management for Jira",
    period: "Dec 2026",
    role: "Co-developer, AI & full-stack engineer",
    place: "The drawing office",
    description:
      "An Atlassian Forge app that classifies client change requests against a frozen, human-approved scope baseline. Every decision comes with a quote from the source as evidence, and the quote is verified in code.",
    problem:
      "Change requests don't arrive as tidy tickets. They come as chat exports, PDFs, screenshots, voice notes and Hinglish, and each one has to be weighed against what was actually agreed.",
    architecture: [
      "Forge app in TypeScript with zod, structured as ports and adapters",
      "FastAPI and Django services behind it for intake and classification",
      "Client follow-up tracking, PDF exports and one-click Jira change requests",
      "Both services ship as one Docker image on an Azure VM over HTTPS",
      "RS256 token verification and per-installation data isolation",
    ],
    build:
      "People keep the final say. The Rovo agent has ten actions and all of them are read-only, so approvals and Jira writes only happen through human-controlled workflows.",
    stats: [
      { value: "196", label: "automated tests" },
      { value: "10", label: "read-only agent actions" },
      { value: "3", label: "components under test" },
    ],
    tags: ["Atlassian Forge", "TypeScript", "FastAPI", "Django", "Rovo agent", "Docker", "Azure"],
    links: [
      { label: "View the code", href: "https://github.com/DeepMehta06/Archlens-App-for-Business-Teams" },
    ],
  },
  {
    id: "causaltwin",
    name: "CausalTwin",
    tagline: "A causal digital twin for root-cause correction",
    period: "Dec 2026",
    role: "Full-stack ML engineer",
    place: "The twin mills",
    description:
      "Discovers the causal graph of a system with PCMCI+, fits a structural causal model to it, then searches for the smallest corrective intervention and verifies it in a simulator with hidden ground truth.",
    problem:
      "When a process fails, knowing which signals moved together doesn't tell you what to change. Correcting it means finding the cause, and then the smallest action that fixes it.",
    architecture: [
      "Causal graph discovery with PCMCI+",
      "A structural causal model fitted to the discovered graph",
      "Search for the smallest corrective intervention",
      "Verification in a simulator whose ground truth stays hidden",
      "FastAPI service with a Next.js interface",
    ],
    build:
      "Every recommendation has to survive the simulator. Across 200 failure episodes on an 18-variable synthetic plant, mean risk reduction matched the oracle at 13.2 points, against 9.2 for a SHAP baseline.",
    stats: [
      { value: "0.965", label: "graph-recovery F1" },
      { value: "13.2 pts", label: "mean risk reduction, 9.2 for SHAP" },
      { value: "200", label: "failure episodes" },
    ],
    tags: ["PCMCI+", "Structural causal models", "FastAPI", "Next.js"],
    links: [{ label: "View the code", href: "https://github.com/DeepMehta06/CausalTwin" }],
  },
  {
    id: "signbridge",
    name: "SignBridge",
    tagline: "Indian Sign Language recognition and translation",
    period: "Sep 2026 – Present",
    role: "ML engineer",
    place: "The bridge",
    description:
      "A CNN–BiLSTM trained on MediaPipe hand and pose keypoints that recognises 265 signs, with pose-to-English translation in development on top of it.",
    problem:
      "Recognising a single sign is a classification problem. Translating signing into an English sentence is a language problem. SignBridge works on both.",
    architecture: [
      "MediaPipe hand and pose keypoints as the input",
      "CNN–BiLSTM classifier over 265 classes from the INCLUDE dataset",
      "T5-small with a pose adapter for pose-to-English translation, in development",
      "Temporal and contrastive variants compared against each other",
    ],
    build:
      "The translation variants are evaluated with a dedicated grounding suite.",
    stats: [
      { value: "71.35%", label: "top-1 accuracy" },
      { value: "90.65%", label: "top-5 accuracy" },
      { value: "265", label: "sign classes" },
    ],
    tags: ["PyTorch", "MediaPipe", "CNN–BiLSTM", "T5-small", "INCLUDE"],
    links: [{ label: "View the code", href: "https://github.com/DeepMehta06/SignBridge" }],
  },
];

export const moreProjects = [
  {
    id: "voxsure",
    name: "VoxSure",
    tagline: "A voice reader that checks its own work",
    period: "Dec 2026",
    place: "The listening post",
    description: "Reads invoices and statements aloud, then listens to its own audio and checks amounts, dates and names against the source. What it can't confirm gets flagged.",
    problem: "Text-to-speech can say an amount or a date wrongly and sound completely sure of it. On an invoice, that is the part that matters.",
    architecture: [
      "Typed extraction of amounts, dates, names and identifiers",
      "A deterministic verbaliser turns them into spoken form",
      "Gradium text-to-speech, then speech-to-text on the same audio",
      "Field-aware alignment gives every item a status",
      "Bounded, targeted repair for the ones that fail"
    ],
    build: "The audio is parsed without sight of the expected answer, so a pass means the value was actually heard.",
    stats: [],
    tags: [
      "Python",
      "Gradium TTS",
      "Gradium STT",
      "Voice verification"
    ],
    links: [
      {
        label: "View the code",
        href: "https://github.com/DeepMehta06/VoxSure"
      }
    ]
  },
  {
    id: "investiq",
    name: "InvestIQ",
    tagline: "Portfolio research with the working shown",
    period: "2026",
    place: "The counting house",
    description: "Optimises long-only portfolios of stocks and ETFs, including Indian listings, measures their risk and tests each method on days it has not seen.",
    problem: "An optimiser that hands back weights without explaining them asks you to take them on trust.",
    architecture: [
      "Mean-variance optimisation with cvxpy and Ledoit–Wolf shrinkage",
      "An ML return forecast (ridge and random forest) blended with the historical estimate",
      "Walk-forward backtests against an equal-weight baseline",
      "Sharpe, Sortino, drawdown, VaR and CVaR",
      "React and TypeScript front end on a FastAPI service"
    ],
    build: "Every number comes with a worked calculation from your own results, and the app says so when the ML strategy does not beat the historical one.",
    stats: [],
    tags: [
      "FastAPI",
      "cvxpy",
      "scikit-learn",
      "React",
      "TypeScript"
    ],
    links: [
      {
        label: "View the code",
        href: "https://github.com/DeepMehta06/InvestIQ"
      }
    ]
  },
  {
    id: "pixie",
    name: "Pixie",
    tagline: "RAG chatbot for Indian insurance consumers",
    period: "Mar – Apr 2026",
    place: "The reading room",
    description: "Answers insurance questions from IRDAI documents with citations, using BM25 and dense retrieval fused together, then reranked.",
    problem: "Indian insurance policy sits in documents almost nobody outside the industry reads. A plain language model answers fluently with nothing behind it.",
    architecture: [
      "BM25 and dense retrieval fused with reciprocal rank fusion",
      "Cross-encoder reranking over the candidates",
      "PageRank authority scoring over the citation graph",
      "Self-evaluation with conditional regeneration",
      "Entity verification against the retrieved text"
    ],
    build: "A drafted answer is scored and written again if it falls short, and the names in it are checked against the sources.",
    stats: [
      {
        value: "13",
        label: "interface languages"
      },
      {
        value: "10",
        label: "insurance intents"
      }
    ],
    tags: [
      "RAG",
      "BM25 + dense retrieval",
      "Cross-encoder reranking",
      "Groq Llama 3.3-70B"
    ],
    links: [
      {
        label: "View the code",
        href: "https://github.com/DeepMehta06/Pixie-AI-Insurance-RAG-based-educational-multilingual-Chatbot"
      }
    ]
  },
  {
    id: "krushiunnati",
    name: "KrushiUnnati",
    tagline: "Smart farming platform",
    period: "Jan 2026",
    place: "The farm",
    description: "Recommends crops from soil nutrient readings and advises on fertiliser and irrigation. First place in a national hackathon's Smart Agriculture track.",
    problem: "A farmer deciding what to plant often has soil test numbers and little help reading them.",
    architecture: [
      "Random forest crop recommender from soil NPK values",
      "FastAPI and scikit-learn prediction service",
      "Express and TypeScript API with SQLite",
      "React front end"
    ],
    build: "Took first place in the Smart Agriculture track against more than 500 teams.",
    stats: [
      {
        value: "1st",
        label: "Smart Agriculture track"
      },
      {
        value: "500+",
        label: "teams"
      },
      {
        value: "22",
        label: "crops"
      }
    ],
    tags: [
      "scikit-learn",
      "FastAPI",
      "React",
      "Node.js"
    ],
    links: [
      {
        label: "View the code",
        href: "https://github.com/DeepMehta06/Krushi-Unnati-Hackathon-Project"
      }
    ]
  },
  {
    id: "scholarship",
    name: "Scholarship Chain",
    tagline: "Scholarships released by rules everyone can see",
    period: "2026",
    place: "The town hall",
    description: "Colleges, governments and sponsors share one process: smart contracts check eligibility, collect approvals and release the funds.",
    problem: "Students wait months with no view of where an application stands or why it was turned down.",
    architecture: [
      "Solidity smart contracts, built with Hardhat",
      "Eligibility rules checked on chain",
      "Approval from several parties before release",
      "MetaMask sign-in and EIP-712 signatures",
      "Next.js and TypeScript front end"
    ],
    build: "Every action is recorded on chain, so anyone can audit where the money went.",
    stats: [],
    tags: [
      "Solidity",
      "Ethereum",
      "Next.js",
      "TypeScript"
    ],
    links: [
      {
        label: "View the code",
        href: "https://github.com/DeepMehta06/Multi-Authority-Scholarship-Blockchain-Project"
      }
    ]
  },
  {
    id: "malware",
    name: "Android malware detection",
    tagline: "Judged on apps from a second dataset",
    period: "2026",
    place: "The watchtower",
    description: "Classifies Android apps from what they declare and what they do when run, then tests the model on data collected independently.",
    problem: "A model that does well on its own test split can fall apart on apps gathered somewhere else.",
    architecture: [
      "Static features from the manifest and API calls",
      "Dynamic features from system and binder calls",
      "Leakage-safe train, validation and test splits",
      "Preprocessing fitted on training data only",
      "LightGBM, NuSVC and QDA compared"
    ],
    build: "Internal and external results are always reported separately, never averaged.",
    stats: [
      {
        value: "11,598",
        label: "apps in the training dataset"
      }
    ],
    tags: [
      "Python",
      "LightGBM",
      "scikit-learn",
      "Android"
    ],
    links: [
      {
        label: "View the code",
        href: "https://github.com/DeepMehta06/App-Malware-Detection"
      }
    ]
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
    ],
    tags: ["ONNX Runtime Web", "Llama-2-70B", "Offline-first PWA", "WHO-grounded agents"],
    links: [],
  },
];
