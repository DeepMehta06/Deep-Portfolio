/*
  Research and work experience. Content carried over verbatim from the
  incumbent Research & Work Ex page — no publications, collaborators or
  responsibilities have been added.
*/

export const research = {
  heading: "Learning to make models trustworthy on data that was never clean.",
  role: "ML Research Intern",
  org: "Indian Institute of Remote Sensing (IIRS), ISRO",
  period: "June 2026 – Present",
  summary:
    "Developing a multi-stage atmospheric data analysis pipeline that integrates 10 heterogeneous HDF4/HDF5/NetCDF datasets — temporal alignment, climatology/trend removal, ENSO/IOD confounder removal, and AR(1) prewhitening — to investigate aerosol–isotope and moisture–isotope relationships across multiple Indian regions.",
  pipeline: [
    { step: "Ingest", detail: "10 heterogeneous HDF4 / HDF5 / NetCDF datasets" },
    { step: "Align", detail: "Temporal alignment across sources" },
    { step: "Detrend", detail: "Climatology and trend removal" },
    { step: "Deconfound", detail: "ENSO / IOD confounder removal" },
    { step: "Prewhiten", detail: "AR(1) prewhitening before causal inference" },
  ],
  methods: [
    "PCMCI+",
    "Granger causality",
    "Transfer Entropy",
    "EOF analysis",
    "Bootstrap resampling",
    "Benjamini–Hochberg FDR correction",
  ],
};

export const training = [
  {
    org: "Stanford / DeepLearning.AI",
    items: ["Supervised Machine Learning", "Advanced Learning Algorithms", "Unsupervised Learning"],
  },
  {
    org: "WorldQuant University",
    items: ["Data Science Lab", "Deep Learning Lab"],
  },
];
