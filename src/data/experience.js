/*
  Work, research and coursework, taken from the December 2026 resume.
  The cleaning steps follow the methods section of the aerosol and isotope
  manuscript. No results from that unpublished work belong here.
*/

export const experienceHeading = "Learning to make models trustworthy on data that was never clean.";

/* Title, authors and volume as recorded by Crossref for the DOI. */
export const publications = [
  {
    id: "mars-dust",
    title:
      "A leakage-free YOLO framework for Martian dust storm detection using multi-mission orbital imagery and the MDAD catalogue",
    venue: "Planetary and Space Science (Elsevier)",
    issue: "Volume 285, article 106388, 2027",
    date: "2027-01-01",
    authors: [
      "Manu Mehta",
      "Padmavati Shrivastava",
      "Raghavendra Pratap Singh",
      "Varsha Hole",
      "Aayush Kolte",
      "Deep Mehta",
      "Vedant Chaudhari",
      "Rahul Prasad",
      "Nitesh Kumar",
    ],
    summary:
      "Mars maps from consecutive days look almost identical, so a random train/test split lets near-copies of a scene leak into testing. We kept whole mission subphases and storm sequences in a single split, using 4,635 daily global maps from two orbiters.",
    result:
      "On unseen mission subphases, the final YOLO ensemble finds 68% of catalogued storms at 68% precision. In a controlled comparison, a random split inflated mAP@0.5 from 0.368 to 0.451.",
    shelf: {
      summary:
        "Can you trust a dust storm detector that has practically seen the test images already? This paper builds a test where it can't have, and reports what the detector still manages.",
      points: [
        "Daily global maps from Mars Global Surveyor and Mars Reconnaissance Orbiter, Mars Years 24 to 32",
        "Storm labels built from the Mars Dust Activity Database",
        "YOLOv8, YOLO26 and RT-DETR compared, then YOLO models combined into the final detector",
        "67% of large storms found, up from 29% with a single fixed-box YOLO26s",
      ],
    },
    links: [
      { label: "Read the paper", href: "https://doi.org/10.1016/j.pss.2026.106388" },
      { label: "Code and splits", href: "https://doi.org/10.5281/zenodo.24016277" },
    ],
  },
];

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
