/*
  Writing.

  Each entry is { slug, title, date: "YYYY-MM-DD", category, summary, links }
  with optional `venue`, `authors`, `points` and `when`, which replaces the
  printed date where only the year is certain. `links` is a list of
  { label, href }, the first being the main button. Paper titles, authors and
  venue are as recorded by Crossref for the DOI. The section sorts newest
  first, turns on category filtering at five entries and shows the empty state
  at none.
*/

export const entries = [
  {
    slug: "mars-dust",
    title:
      "A leakage-free YOLO framework for Martian dust storm detection using multi-mission orbital imagery and the MDAD catalogue",
    date: "2027-01-01",
    when: "2027",
    category: "Journal paper",
    venue: "Planetary and Space Science (Elsevier), volume 285, article 106388",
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
      "Can you trust a dust storm detector that has practically seen the test images already? This paper builds a test where it can't have, and reports what the detector still manages.",
    points: [
      "4,635 daily global maps from Mars Global Surveyor and Mars Reconnaissance Orbiter, Mars Years 24 to 32, labelled from the Mars Dust Activity Database",
      "Whole mission subphases and storm sequences kept in one split. In a controlled comparison, a random split inflated mAP@0.5 from 0.368 to 0.451",
      "YOLOv8, YOLO26 and RT-DETR compared, then YOLO models combined into the final detector",
      "68% of catalogued storms found at 68% precision, and 67% of large storms, up from 29% with a single fixed-box YOLO26s",
    ],
    links: [
      { label: "Read the paper", href: "https://doi.org/10.1016/j.pss.2026.106388" },
      { label: "Code and splits", href: "https://doi.org/10.5281/zenodo.24016277" },
    ],
  },
];

export const FILTER_THRESHOLD = 5;

export const emptyState = {
  heading: "The shelf is still empty.",
  body:
    "I haven't published any writing yet. When I do, it'll be notes on what actually broke — retrieval that returned confident nonsense, a causal result that didn't survive a bootstrap — rather than tutorials.",
  nudge: "Until then, the projects and the research are the longer read.",
};
