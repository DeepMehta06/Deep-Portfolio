/*
  Writing.

  This repository contains no published articles, so `entries` is empty and
  the section renders an honest empty state. Nothing here is a placeholder
  to be mistaken for a real post.

  To publish a piece, add an object with:
    { slug, title, date: "YYYY-MM-DD", category, summary, href }
  `href` may be an external URL or a path. The section sorts newest first
  and turns on category filtering once there are five or more entries.
*/

export const entries = [];

export const FILTER_THRESHOLD = 5;

export const emptyState = {
  heading: "The shelf is still empty.",
  body:
    "I haven't published any writing yet. When I do, it'll be notes on what actually broke — retrieval that returned confident nonsense, a causal result that didn't survive a bootstrap — rather than tutorials.",
  nudge: "Until then, the projects and the research are the longer read.",
};
