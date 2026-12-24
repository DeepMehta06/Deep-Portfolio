/*
  Work, research and coursework, taken from the December 2026 resume.
  The cleaning steps follow the methods section of the aerosol and isotope
  manuscript. No results from that unpublished work belong here.
*/

export const experienceHeading = "Learning to make models trustworthy on data that was never clean.";

export const roles = [
  {
    id: "iirs",
    role: "ML Research Intern",
    org: "Indian Institute of Remote Sensing (IIRS), ISRO",
    period: "June 2026 – Present",
    work: [
      {
        title: "A satellite lidar pipeline, end to end",
        text: "Turns raw aerosol observations into a quality-controlled gridded product. It is validated against independent satellite and ground-based references with uncertainty estimation, and corrects for correlated samples and duplicated records.",
      },
      {
        title: "Finding dust storms on Mars",
        text: "Developed and ensembled deep learning object detection models, comparing architectures under an overlap-free evaluation so the reported performance reflects real-world generalisation.",
      },
      {
        title: "Aerosols, moisture and isotopes",
        text: "Studied how aerosols and water vapour isotopes vary together, across 10 HDF4, HDF5 and NetCDF datasets. What comes out is reported as association, not as proof of cause.",
      },
    ],
    pipelineTitle: "How the aerosol and isotope data gets cleaned",
    pipeline: [
      { step: "Check", detail: "Model files checked for units, levels, grid, time and range; odd months flagged before any result" },
      { step: "Harmonise", detail: "One shared grid; fill values dropped, real zeros kept, thinly covered cells left out" },
      { step: "Strip", detail: "Seasonal cycle, trend, ENSO and Indian Ocean Dipole signals removed" },
      { step: "Calibrate", detail: "p-values set against simulated maps, because the textbook test is too eager here" },
      { step: "Stress", detail: "Corrected for testing many cells, then re-run under different choices" },
    ],
    tagsTitle: "Methods it rests on",
    tags: [
      "PCMCI+",
      "Granger causality",
      "Transfer Entropy",
      "EOF analysis",
      "Bootstrap analysis",
      "Benjamini–Hochberg FDR correction",
    ],
  },
  {
    id: "spjimr",
    role: "Project Intern",
    org: "S.P. Jain Institute of Management and Research (SPJIMR), Mumbai",
    period: "June 2026 – Present",
    work: [
      {
        title: "A stock market that runs in the classroom",
        text: "Built a simulation platform with a stochastic five-factor pricing engine, covering innovation, liquidity and sentiment among others. It serves 500 NSE and BSE companies over STOMP WebSocket at sub-16ms delta latency.",
      },
      {
        title: "Two dashboards and a course for new investors",
        text: "Professor and student dashboards with live candlestick charts and role-based access, plus a retail investor education module covering key financial ratios aligned to SEBI and AMFI classifications.",
      },
    ],
    tagsTitle: "Built with",
    tags: ["Spring Boot", "React 18", "MySQL", "Docker", "STOMP WebSocket", "JWT + Spring Security RBAC"],
  },
];

export const training = [
  {
    org: "Stanford / DeepLearning.AI",
    items: ["Supervised Machine Learning", "Advanced Learning Algorithms", "Unsupervised Learning"],
  },
  {
    org: "WorldQuant University",
    items: ["Data Science Lab", "Deep Learning Lab"],
  },
  {
    org: "Scrimba",
    items: ["Frontend Career Path"],
  },
  {
    org: "GeeksforGeeks",
    items: ["Product Management", "Next.js"],
  },
];
