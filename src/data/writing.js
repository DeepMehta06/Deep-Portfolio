/*
  Writing.

  Published papers come from experience.js, so each is described in one place.
  To add a note or article, put an object in `notes`:
    { slug, title, date: "YYYY-MM-DD", category, summary, points, links }
  `links` is a list of { label, href }, the first being the main button, and
  `points` is optional. `when` replaces the printed date where only the year
  is certain. The section sorts newest first, turns on
  category filtering at five entries and shows the empty state at none.
*/

import { publications } from "./experience.js";

const notes = [];

const papers = publications.map((p) => ({
  slug: p.id,
  title: p.title,
  date: p.date,
  when: p.date.slice(0, 4),
  category: "Journal paper",
  venue: p.venue,
  summary: p.shelf.summary,
  points: p.shelf.points,
  links: p.links,
}));

export const entries = [...papers, ...notes];

export const FILTER_THRESHOLD = 5;

export const emptyState = {
  heading: "The shelf is still empty.",
  body:
    "I haven't published any writing yet. When I do, it'll be notes on what actually broke — retrieval that returned confident nonsense, a causal result that didn't survive a bootstrap — rather than tutorials.",
  nudge: "Until then, the projects and the research are the longer read.",
};
